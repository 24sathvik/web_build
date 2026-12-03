#!/usr/bin/env node

import fs from "fs";
import path from "path";
import http from "http";
import { spawn, execSync } from "child_process";
import ts from "typescript";

/**
 * ZYXEN Automated SEO, Metadata, Content, FAQ & Structured Data Audit
 * Verifies sitemap URLs, HTTP 200, title/desc uniqueness & lengths, single h1,
 * canonicals, Open Graph, Twitter cards, html lang, valid JSON-LD schemas,
 * primary keyword placement & density (<= 2%), FAQ parity & site-wide uniqueness,
 * minimum word counts (About >= 900, Solutions >= 800), zero tech stack mentions
 * on non-blog pages (except /privacy-policy), internal links, llms.txt, and RSS feed.
 */

const PORT = 3000;
const BASE_URL = process.env.AUDIT_BASE_URL || `http://localhost:${PORT}`;
const SITE_DOMAIN = "zyxen.in";

function loadSeoKeywordsConfig() {
  const kwPath = path.join(process.cwd(), "src", "content", "seo-keywords.ts");
  const src = fs.readFileSync(kwPath, "utf8");
  const transpiled = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  const mod = { exports: {} };
  const fn = new Function("exports", "require", "module", transpiled);
  fn(mod.exports, () => ({}), mod);
  return mod.exports;
}

const { SEO_KEYWORDS, FORBIDDEN_TECH_TERMS } = loadSeoKeywordsConfig();

let serverProcess = null;

async function isServerRunning(url) {
  return new Promise((resolve) => {
    const req = http.get(url, () => {
      resolve(true);
    });
    req.on("error", () => resolve(false));
    req.setTimeout(1000, () => {
      req.destroy();
      resolve(false);
    });
  });
}

async function ensureServer() {
  const running = await isServerRunning(`${BASE_URL}/`);
  if (running) {
    console.log(`Server already running at ${BASE_URL}`);
    return;
  }

  console.log(`Starting server on port ${PORT}...`);
  serverProcess = spawn("npx", ["next", "start", "-p", String(PORT)], {
    stdio: "inherit",
    shell: true,
  });

  const start = Date.now();
  while (Date.now() - start < 30000) {
    await new Promise((r) => setTimeout(r, 1000));
    if (await isServerRunning(`${BASE_URL}/`)) {
      console.log(`Server started at ${BASE_URL}`);
      return;
    }
  }
  throw new Error("Server failed to start within 30 seconds");
}

function stopServer() {
  if (!serverProcess) return;
  console.log("\nStopping server...");
  try {
    if (process.platform === "win32") {
      execSync(`taskkill /pid ${serverProcess.pid} /T /F`, { stdio: "ignore" });
    } else {
      serverProcess.kill("SIGTERM");
    }
  } catch { }
  serverProcess = null;
}

let totalErrors = 0;
function logPass(msg) {
  console.log(`  \x1b[32m✔\x1b[0m ${msg}`);
}
function logFail(msg) {
  console.error(`  \x1b[31m✖ [FAIL]\x1b[0m ${msg}`);
  totalErrors++;
}
function logSection(title) {
  console.log(`\n\x1b[1m\x1b[36m▶ ${title}\x1b[0m`);
}

async function fetchText(url) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} ${res.statusText} for ${url}`);
  }
  return await res.text();
}

function decodeHtmlEntities(str) {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&ndash;/g, "–")
    .replace(/&mdash;/g, "—")
    .replace(/&bull;/g, "•")
    .replace(/&rarr;/g, "→")
    .replace(/&lsquo;/g, "‘")
    .replace(/&rsquo;/g, "’")
    .replace(/&ldquo;/g, "“")
    .replace(/&rdquo;/g, "”")
    .replace(/&nbsp;/g, " ");
}

function stripTagsAndNormalize(rawHtml) {
  return decodeHtmlEntities(
    rawHtml
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<!--[\s\S]*?-->/g, "")
      // Strip inline formatting/link wrappers without introducing artificial spaces before punctuation
      .replace(/<\/?(?:a|span|strong|em|b|i|small|code|time|mark|abbr|sub|sup)(?:\s[^>]*)?>/gi, "")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim()
  );
}

/** Extracts main visible body text excluding global header/nav chrome so "first 100 words" measures actual page copy. */
function extractMainContentText(html) {
  const withoutChrome = html
    .replace(/<header[\s\S]*?<\/header>/gi, " ")
    .replace(/<nav[^>]*aria-label=["']Mobile Navigation["'][\s\S]*?<\/nav>/gi, " ")
    .replace(/<nav[^>]*aria-label=["']Breadcrumb["'][\s\S]*?<\/nav>/gi, " ")
    .replace(/<footer[\s\S]*?<\/footer>/gi, " ");
  return stripTagsAndNormalize(withoutChrome);
}

function parseSitemapUrls(xml) {
  const matches = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)];
  return matches.map((m) => m[1].trim());
}

function extractAttr(html, tagRegex, attr) {
  const tagMatch = html.match(tagRegex);
  if (!tagMatch) return null;
  const attrMatch = tagMatch[0].match(new RegExp(`${attr}\\s*=\\s*["']([^"']*)["']`, "i"));
  return attrMatch ? attrMatch[1] : null;
}

function extractAllJsonLd(html) {
  const scripts = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  const schemas = [];
  for (const s of scripts) {
    try {
      const data = JSON.parse(s[1]);
      schemas.push(data);
    } catch (e) {
      logFail(`JSON-LD syntax parse error: ${e.message}`);
    }
  }
  return schemas;
}

function collectTypes(obj, types = new Set()) {
  if (!obj || typeof obj !== "object") return types;
  if (Array.isArray(obj)) {
    obj.forEach((item) => collectTypes(item, types));
    return types;
  }
  if (obj["@type"]) {
    if (Array.isArray(obj["@type"])) {
      obj["@type"].forEach((t) => types.add(t));
    } else {
      types.add(obj["@type"]);
    }
  }
  if (obj["@graph"] && Array.isArray(obj["@graph"])) {
    obj["@graph"].forEach((item) => collectTypes(item, types));
  }
  for (const key of Object.keys(obj)) {
    if (typeof obj[key] === "object") {
      collectTypes(obj[key], types);
    }
  }
  return types;
}

function extractFaqJsonLdItems(schemas) {
  const items = [];
  function walk(node) {
    if (!node || typeof node !== "object") return;
    if (Array.isArray(node)) {
      node.forEach(walk);
      return;
    }
    if (node["@type"] === "FAQPage" && Array.isArray(node.mainEntity)) {
      for (const q of node.mainEntity) {
        items.push({
          question: (q.name || "").replace(/\s+/g, " ").trim(),
          answer: (q.acceptedAnswer?.text || "").replace(/\s+/g, " ").trim(),
        });
      }
    }
    for (const k of Object.keys(node)) {
      if (typeof node[k] === "object") walk(node[k]);
    }
  }
  schemas.forEach(walk);
  return items;
}

function extractVisibleFaqItems(html) {
  const blocks = [...html.matchAll(/<details[^>]*data-faq-item=["']true["'][^>]*>([\s\S]*?)<\/details>/gi)];
  return blocks.map((b) => {
    const inner = b[1];
    const qMatch = inner.match(/data-faq-question=["']true["'][^>]*>([\s\S]*?)<\/span>/i) ||
      inner.match(/<summary[^>]*>([\s\S]*?)<\/summary>/i);
    const aMatch = inner.match(/<p[^>]*data-faq-answer=["']true["'][^>]*>([\s\S]*?)<\/p>/i);
    return {
      question: qMatch ? stripTagsAndNormalize(qMatch[1]) : "",
      answer: aMatch ? stripTagsAndNormalize(aMatch[1]) : "",
    };
  });
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function findForbiddenTechMentions(text) {
  const hits = [];
  for (const term of FORBIDDEN_TECH_TERMS) {
    const pattern = new RegExp(`\\b${escapeRegExp(term)}\\b`, "i");
    if (pattern.test(text)) {
      hits.push(term);
    }
  }
  return hits;
}

const pageMetricsReport = [];
const globalSeenFaqQuestions = new Map();

function auditSeoKeywordsFaqsAndTech({ routePath, html, title, desc, schemas }) {
  const kwConfig = SEO_KEYWORDS[routePath];
  const visibleFull = stripTagsAndNormalize(html);
  const wordsFull = visibleFull.split(/\s+/).filter(Boolean);
  const mainText = extractMainContentText(html);
  const mainWords = mainText.split(/\s+/).filter(Boolean);

  // Check forbidden tech stack mentions on all non-blog pages except /privacy-policy
  if (!routePath.startsWith("/blogs") && routePath !== "/privacy-policy") {
    const allSchemaStr = JSON.stringify(schemas);
    const metaTagsStr = [title, desc].join(" ");
    const combinedCheckText = `${visibleFull} ${metaTagsStr} ${allSchemaStr}`;
    const techHits = findForbiddenTechMentions(combinedCheckText);
    if (techHits.length > 0) {
      logFail(`Forbidden tech stack mentions found on ${routePath}: ${techHits.join(", ")}`);
    } else {
      logPass(`Zero tech stack mentions on ${routePath}`);
    }
  }

  let faqCount = 0;
  let densityPct = 0;

  if (kwConfig) {
    // 1. Word count checks
    if (wordsFull.length >= kwConfig.minWords) {
      logPass(`Word count healthy: ${wordsFull.length} words (>= ${kwConfig.minWords} required)`);
    } else {
      logFail(`Word count ${wordsFull.length} < minimum ${kwConfig.minWords} on ${routePath}`);
    }
    if (routePath === "/about" && wordsFull.length > 1450) {
      logFail(`/about word count ${wordsFull.length} exceeds 1450-word ceiling`);
    }

    // 2. Primary keyword placement checks
    const kwLower = kwConfig.primaryKeyword.toLowerCase();
    if (!kwConfig.keepHomeTitleAndH1) {
      if (title.toLowerCase().includes(kwLower)) {
        logPass(`Primary keyword present in <title>`);
      } else {
        logFail(`Primary keyword "${kwConfig.primaryKeyword}" missing from <title>: "${title}"`);
      }

      if (desc.toLowerCase().includes(kwLower)) {
        logPass(`Primary keyword present in <meta description>`);
      } else {
        logFail(`Primary keyword "${kwConfig.primaryKeyword}" missing from <meta description>`);
      }

      const headings = [...html.matchAll(/<h[12][^>]*>([\s\S]*?)<\/h[12]>/gi)].map((m) =>
        stripTagsAndNormalize(m[1]).toLowerCase()
      );
      const h1OrH2HasKw = headings.some((h) => h.includes(kwLower));
      if (h1OrH2HasKw) {
        logPass(`Primary keyword present in <h1> or <h2>`);
      } else {
        logFail(`Primary keyword "${kwConfig.primaryKeyword}" missing from <h1>/<h2>`);
      }
    }

    const first100 = mainWords.slice(0, 100).join(" ").toLowerCase();
    if (first100.includes(kwLower)) {
      logPass(`Primary keyword present in first 100 visible words`);
    } else {
      logFail(`Primary keyword "${kwConfig.primaryKeyword}" missing from first 100 words`);
    }

    // 3. Keyword density ceiling (<= 2%)
    const kwMatches = visibleFull.toLowerCase().match(new RegExp(escapeRegExp(kwLower), "g")) || [];
    const kwWordLen = kwLower.split(/\s+/).length;
    densityPct = wordsFull.length > 0 ? ((kwMatches.length * kwWordLen) / wordsFull.length) * 100 : 0;
    if (densityPct <= 2.0) {
      logPass(`Primary keyword density ${densityPct.toFixed(2)}% (<= 2.00% ceiling)`);
    } else {
      logFail(`Primary keyword density ${densityPct.toFixed(2)}% exceeds 2.00% ceiling`);
    }

    // 4. Visible FAQ + JSON-LD exact match + site-wide question uniqueness
    const visibleFaqs = extractVisibleFaqItems(html);
    const jsonLdFaqs = extractFaqJsonLdItems(schemas);
    faqCount = visibleFaqs.length;

    if (visibleFaqs.length >= kwConfig.minFaqs) {
      logPass(`Visible <details> FAQ count ${visibleFaqs.length} (>= ${kwConfig.minFaqs} required)`);
    } else {
      logFail(`Expected >= ${kwConfig.minFaqs} visible FAQs on ${routePath}, found ${visibleFaqs.length}`);
    }

    if (jsonLdFaqs.length !== visibleFaqs.length) {
      logFail(`FAQPage JSON-LD count (${jsonLdFaqs.length}) != visible FAQ count (${visibleFaqs.length}) on ${routePath}`);
    } else if (visibleFaqs.length > 0) {
      let parityMismatch = false;
      for (let i = 0; i < visibleFaqs.length; i++) {
        const v = visibleFaqs[i];
        const j = jsonLdFaqs[i];
        if (v.question !== j.question || v.answer !== j.answer) {
          logFail(`FAQ #${i + 1} visible vs JSON-LD mismatch on ${routePath}`);
          parityMismatch = true;
        }
        const qNorm = v.question.toLowerCase();
        if (globalSeenFaqQuestions.has(qNorm)) {
          logFail(`Duplicate FAQ question on ${routePath} (also on ${globalSeenFaqQuestions.get(qNorm)}): "${v.question}"`);
        } else {
          globalSeenFaqQuestions.set(qNorm, routePath);
        }
      }
      if (!parityMismatch) {
        logPass(`All ${visibleFaqs.length} FAQs match FAQPage JSON-LD verbatim & are unique site-wide`);
      }
    }
  }

  pageMetricsReport.push({
    path: routePath,
    words: wordsFull.length,
    faqs: faqCount,
    density: kwConfig ? `${densityPct.toFixed(2)}%` : "n/a",
  });
}

async function runAudit() {
  await ensureServer();
  console.log(`Starting SEO Audit against ${BASE_URL}...`);

  // 1. Audit /sitemap.xml
  logSection("1. Sitemap Discovery & Validation");
  let sitemapXml;
  try {
    sitemapXml = await fetchText(`${BASE_URL}/sitemap.xml`);
    logPass("Fetched /sitemap.xml with 200 OK");
  } catch (err) {
    logFail(`Failed to fetch /sitemap.xml: ${err.message}`);
    process.exit(1);
  }

  const sitemapUrls = parseSitemapUrls(sitemapXml);
  if (sitemapUrls.length === 0) {
    logFail("Sitemap is empty or failed to parse <loc> tags");
    process.exit(1);
  }
  logPass(`Discovered ${sitemapUrls.length} URLs in sitemap`);

  const seenTitles = new Map();
  const seenDescriptions = new Map();
  const internalLinksToCheck = new Set();

  // 2. Audit Each URL in Sitemap
  logSection("2. Auditing Pages for Metadata, Schema, Keywords, FAQs & HTML Hygiene");
  for (const rawUrl of sitemapUrls) {
    const parsed = new URL(rawUrl);
    const localUrl = `${BASE_URL}${parsed.pathname}`;
    console.log(`\nTesting: \x1b[33m${parsed.pathname}\x1b[0m`);

    let html;
    try {
      const res = await fetch(localUrl);
      if (res.status !== 200) {
        logFail(`${parsed.pathname} returned status ${res.status}`);
        continue;
      }
      logPass(`Status 200 OK`);
      html = await res.text();
    } catch (err) {
      logFail(`Fetch error for ${parsed.pathname}: ${err.message}`);
      continue;
    }

    // 2a. HTML Lang
    const langMatch = html.match(/<html[^>]*lang=["']([^"']*)["']/i);
    if (langMatch && langMatch[1] === "en-IN") {
      logPass(`HTML lang="en-IN"`);
    } else {
      logFail(`HTML lang missing or invalid: found "${langMatch ? langMatch[1] : "none"}", expected "en-IN"`);
    }

    // 2b. Title
    const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const titleRaw = titleMatch ? titleMatch[1].trim() : "";
    const decodedTitle = decodeHtmlEntities(titleRaw);
    if (!decodedTitle) {
      logFail(`Missing <title> tag`);
    } else {
      if (decodedTitle.length > 60) {
        logFail(`Title length > 60 chars (${decodedTitle.length}): "${decodedTitle}"`);
      } else {
        logPass(`Title (length ${decodedTitle.length}): "${decodedTitle}"`);
      }
      if (seenTitles.has(decodedTitle)) {
        logFail(`Duplicate title found on ${parsed.pathname} (matches ${seenTitles.get(decodedTitle)})`);
      } else {
        seenTitles.set(decodedTitle, parsed.pathname);
      }
    }

    // 2c. Meta Description
    const descMatch = html.match(/<meta\s+name=["']description["']\s+content=["']([\s\S]*?)["']/i) ||
      html.match(/<meta\s+content=["']([\s\S]*?)["']\s+name=["']description["']/i);
    const descRaw = descMatch ? descMatch[1].trim() : "";
    const decodedDesc = decodeHtmlEntities(descRaw);
    if (!decodedDesc) {
      logFail(`Missing <meta name="description"> tag`);
    } else {
      if (decodedDesc.length < 70 || decodedDesc.length > 160) {
        logFail(`Description outside 70-160 range (${decodedDesc.length} chars): "${decodedDesc}"`);
      } else {
        logPass(`Description (length ${decodedDesc.length} chars)`);
      }
      if (seenDescriptions.has(decodedDesc)) {
        logFail(`Duplicate description found on ${parsed.pathname} (matches ${seenDescriptions.get(decodedDesc)})`);
      } else {
        seenDescriptions.set(decodedDesc, parsed.pathname);
      }
    }

    // 2d. Heading Hierarchy & Single <h1>
    const h1Matches = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)];
    if (h1Matches.length === 1) {
      const h1Text = stripTagsAndNormalize(h1Matches[0][1]);
      if (h1Text.length > 0) {
        logPass(`Single <h1> verified: "${h1Text.slice(0, 50)}..."`);
      } else {
        logFail(`<h1> is empty`);
      }
    } else {
      logFail(`Expected exactly 1 <h1> tag, found ${h1Matches.length}`);
    }

    // 2e. Canonical Link
    const canonMatch = html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']*)["']/i) ||
      html.match(/<link\s+href=["']([^"']*)["']\s+rel=["']canonical["']/i);
    const canonical = canonMatch ? canonMatch[1].trim() : "";
    if (!canonical) {
      logFail(`Missing canonical tag`);
    } else {
      const normalizedCanon = canonical.replace(/^https?:\/\/[^\/]+/, "");
      const normalizedPath = parsed.pathname.replace(/\/$/, "");
      const targetCanon = normalizedCanon.replace(/\/$/, "");
      if (targetCanon === normalizedPath || (targetCanon === "" && normalizedPath === "")) {
        logPass(`Self-referencing canonical verified: ${canonical}`);
      } else {
        logFail(`Canonical mismatch: page=${parsed.pathname}, canonical=${canonical}`);
      }
    }

    // 2f. Open Graph & Twitter Tags
    const ogTitle = extractAttr(html, /<meta[^>]*property=["']og:title["'][^>]*>/i, "content");
    const ogDesc = extractAttr(html, /<meta[^>]*property=["']og:description["'][^>]*>/i, "content");
    const ogImage = extractAttr(html, /<meta[^>]*property=["']og:image["'][^>]*>/i, "content");
    const ogUrl = extractAttr(html, /<meta[^>]*property=["']og:url["'][^>]*>/i, "content");

    if (ogTitle && ogDesc && ogImage && ogUrl) {
      logPass(`Open Graph tags verified (og:title, og:description, og:image, og:url)`);
    } else {
      logFail(`Missing Open Graph tags: ${JSON.stringify({ ogTitle: !!ogTitle, ogDesc: !!ogDesc, ogImage: !!ogImage, ogUrl: !!ogUrl })}`);
    }

    const twitterCard = extractAttr(html, /<meta[^>]*name=["']twitter:card["'][^>]*>/i, "content");
    const twitterTitle = extractAttr(html, /<meta[^>]*name=["']twitter:title["'][^>]*>/i, "content");
    const twitterImage = extractAttr(html, /<meta[^>]*name=["']twitter:image["'][^>]*>/i, "content");

    if (twitterCard && (twitterTitle || ogTitle) && (twitterImage || ogImage)) {
      logPass(`Twitter card tags verified`);
    } else {
      logFail(`Missing Twitter card tags`);
    }

    // 2g. JSON-LD Schemas
    const schemas = extractAllJsonLd(html);
    const types = new Set();
    schemas.forEach((s) => collectTypes(s, types));

    if (!types.has("Organization") || (!types.has("ProfessionalService") && !types.has("LocalBusiness"))) {
      logFail(`Missing root layout schema (Organization + ProfessionalService/LocalBusiness)`);
    } else {
      const orgNode = schemas
        .flatMap((s) => (Array.isArray(s?.["@graph"]) ? s["@graph"] : [s]))
        .find((node) => node?.["@type"] === "Organization");
      const founders = Array.isArray(orgNode?.founder) ? orgNode.founder : [];
      const founderNames = founders.map((f) => f?.name);
      if (
        founderNames.includes("Nishanth Pallay") &&
        founderNames.includes("Sathvik Devanapalli")
      ) {
        logPass(`Layout schema verified: Organization (with founders), ProfessionalService/LocalBusiness`);
      } else {
        logFail(`Organization JSON-LD missing founder entries for Nishanth Pallay & Sathvik Devanapalli`);
      }
    }

    if (parsed.pathname !== "/") {
      if (types.has("BreadcrumbList")) {
        logPass(`BreadcrumbList schema verified`);
      } else {
        logFail(`Missing BreadcrumbList schema on inner page ${parsed.pathname}`);
      }
    }

    if (parsed.pathname === "/services") {
      if (types.has("Service") && types.has("FAQPage")) {
        logPass(`Service and FAQPage schemas verified on /services`);
      } else {
        logFail(`Missing Service/FAQPage schemas on /services`);
      }
    } else if (parsed.pathname === "/about") {
      const h3Texts = [...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/gi)].map((m) =>
        stripTagsAndNormalize(m[1])
      );
      const overviewMatch = html.match(/01 \/ (?:Overview|Our Story)[\s\S]*?<\/section>/i);
      const overviewText = overviewMatch ? stripTagsAndNormalize(overviewMatch[0]) : "";
      const foundersMatch = html.match(/<section[^>]*id=["']the-founders["'][\s\S]*?<\/section>/i);
      const foundersHtml = foundersMatch ? foundersMatch[0] : "";
      const foundersH2 = foundersHtml.match(/<h2[^>]*>([\s\S]*?)<\/h2>/i);
      const foundersBody = foundersHtml.match(/Built on Purpose\. Designed for Progress\.[\s\S]*$/i);
      const foundersHeadingText = foundersH2 ? stripTagsAndNormalize(foundersH2[1]) : "";
      const foundersVisionText = foundersBody ? stripTagsAndNormalize(foundersBody[0]) : "";

      const nishanthCount = (stripTagsAndNormalize(html).match(/Nishanth Pallay/g) || []).length;
      const sathvikCount = (stripTagsAndNormalize(html).match(/Sathvik Devanapalli/g) || []).length;

      if (overviewText.includes("Nishanth Pallay") && overviewText.includes("Sathvik Devanapalli")) {
        logPass(`/about Overview introduces both founders naturally by name`);
      } else {
        logFail(`/about Overview missing founder names Nishanth Pallay and Sathvik Devanapalli`);
      }

      if (h3Texts.includes("Nishanth Pallay") && h3Texts.includes("Sathvik Devanapalli")) {
        logPass(`/about Founder plates preserve both founder profile names`);
      } else {
        logFail(`/about Founder plates missing Nishanth Pallay or Sathvik Devanapalli`);
      }

      if (
        !foundersHeadingText.includes("Nishanth Pallay") &&
        !foundersHeadingText.includes("Sathvik Devanapalli") &&
        !foundersVisionText.includes("Nishanth Pallay") &&
        !foundersVisionText.includes("Sathvik Devanapalli")
      ) {
        logPass(`/about Founders heading and descriptive vision contain zero repeated name mentions`);
      } else {
        logFail(`/about Founders heading or vision still repeats founder names`);
      }

      if (nishanthCount === 2 && sathvikCount === 2) {
        logPass(`/about keeps each founder name exact once in prose and once in profile card`);
      } else {
        logFail(`/about expected exact 2 visible mentions per founder (Overview + card), got Nishanth=${nishanthCount}, Sathvik=${sathvikCount}`);
      }

      const personNodes = schemas
        .flatMap((s) => (Array.isArray(s?.["@graph"]) ? s["@graph"] : [s]))
        .filter((node) => node?.["@type"] === "Person");
      const personNames = personNodes.map((p) => p?.name);
      if (
        personNames.includes("Nishanth Pallay") &&
        personNames.includes("Sathvik Devanapalli")
      ) {
        logPass(`/about JSON-LD Person schemas verified for both founders`);
      } else {
        logFail(`/about JSON-LD missing Person schema entries for both founders`);
      }
    } else if (parsed.pathname === "/aviation-academy-software") {
      if (types.has("Service") && types.has("FAQPage") && types.has("SoftwareApplication")) {
        logPass(`Service, FAQPage, and SoftwareApplication schemas verified on /aviation-academy-software`);
      } else {
        logFail(`Missing schemas on /aviation-academy-software`);
      }
    } else if (parsed.pathname.startsWith("/blogs/")) {
      if (types.has("BlogPosting")) {
        logPass(`BlogPosting schema verified on ${parsed.pathname}`);
      } else {
        logFail(`Missing BlogPosting schema on ${parsed.pathname}`);
      }
    }

    // 2h. Images with alt
    const imgTags = [...html.matchAll(/<img[^>]*>/gi)];
    let imgAltFailures = 0;
    for (const tag of imgTags) {
      const altMatch = tag[0].match(/alt=["']([^"']*)["']/i);
      if (!altMatch || altMatch[1].trim() === "") {
        logFail(`Image missing alt in ${parsed.pathname}: ${tag[0].slice(0, 80)}`);
        imgAltFailures++;
      }
    }
    if (imgAltFailures === 0 && imgTags.length > 0) {
      logPass(`All ${imgTags.length} images have non-empty alt attributes`);
    }

    // 2i. Phase 10a Keywords, Word Counts, FAQs & Tech Stack Hygiene
    auditSeoKeywordsFaqsAndTech({
      routePath: parsed.pathname,
      html,
      title: decodedTitle,
      desc: decodedDesc,
      schemas,
    });

    // 2j. Collect internal links
    const linkMatches = [...html.matchAll(/<a[^>]*href=["']([^"']*)["'][^>]*>/gi)];
    for (const lm of linkMatches) {
      const href = lm[1].trim();
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("javascript:")) {
        continue;
      }
      if (href.startsWith("/")) {
        internalLinksToCheck.add(href.split("#")[0]);
      } else if (href.startsWith("http://") || href.startsWith("https://")) {
        try {
          const u = new URL(href);
          if (u.hostname === SITE_DOMAIN || u.hostname === `www.${SITE_DOMAIN}` || u.hostname === "localhost") {
            internalLinksToCheck.add(u.pathname);
          }
        } catch { }
      }
    }
  }

  // 3. Verify All Internal Links Resolve with 200 OK
  logSection(`3. Verifying All Discovered Internal Links (${internalLinksToCheck.size} unique URLs)`);
  for (const linkPath of internalLinksToCheck) {
    if (!linkPath) continue;
    const testUrl = `${BASE_URL}${linkPath}`;
    try {
      const res = await fetch(testUrl);
      if (res.status === 200) {
        logPass(`Link ${linkPath} -> 200 OK`);
      } else {
        logFail(`Internal link ${linkPath} returned HTTP ${res.status}`);
      }
    } catch (err) {
      logFail(`Internal link ${linkPath} failed: ${err.message}`);
    }
  }

  // 4. Verify /llms.txt (including zero tech stack mentions)
  logSection("4. Verifying /llms.txt");
  let llmsText = "";
  try {
    llmsText = await fetchText(`${BASE_URL}/llms.txt`);
    const techHits = findForbiddenTechMentions(llmsText);
    if (!llmsText.includes("ZYXEN") || !llmsText.includes("https://zyxen.in")) {
      logFail(`/llms.txt missing expected brand content`);
    } else if (techHits.length > 0) {
      logFail(`/llms.txt contains forbidden tech stack mentions: ${techHits.join(", ")}`);
    } else {
      logPass(`/llms.txt returned valid text (${llmsText.length} bytes) with zero tech stack mentions`);
    }
  } catch (err) {
    logFail(`Failed to fetch /llms.txt: ${err.message}`);
  }

  // 5. Verify /blogs/feed.xml
  logSection("5. Verifying /blogs/feed.xml (RSS)");
  let rssXml = "";
  try {
    rssXml = await fetchText(`${BASE_URL}/blogs/feed.xml`);
    const techHits = findForbiddenTechMentions(rssXml);
    if (!rssXml.includes("<rss") || !rssXml.includes("<channel>") || !rssXml.includes("<item>")) {
      logFail(`/blogs/feed.xml missing expected RSS elements`);
    } else if (techHits.length > 0) {
      logFail(`/blogs/feed.xml contains forbidden tech stack mentions: ${techHits.join(", ")}`);
    } else {
      logPass(`/blogs/feed.xml returned valid RSS feed (${rssXml.length} bytes) with zero tech stack mentions`);
    }
  } catch (err) {
    logFail(`Failed to fetch /blogs/feed.xml: ${err.message}`);
  }

  // 6. Verify Solution Pages (Draft / Live Behavior, Schemas, Word Counts, Keywords, FAQs & Tech Stack)
  logSection("6. Verifying Solution Pages (Draft / Live Behavior, Keywords, FAQs & Schemas)");
  const solutionConfigPath = path.join(process.cwd(), "src", "content", "solutions.ts");
  const solutionConfigContent = fs.readFileSync(solutionConfigPath, "utf8");

  function getSolutionStatuses() {
    const statuses = {};
    const regex = /slug:\s*["']([^"']+)["'][\s\S]*?status:\s*["'](draft|live)["']/g;
    let match;
    while ((match = regex.exec(solutionConfigContent)) !== null) {
      statuses[`/${match[1]}`] = match[2];
    }
    return statuses;
  }

  const SOLUTION_PAGES = [
    { path: "/aviation-exam-portal-software", status: "draft", expectedSchemas: ["BreadcrumbList", "Service", "FAQPage"] },
    { path: "/fee-and-finance-software-for-academies", status: "draft", expectedSchemas: ["BreadcrumbList", "Service", "FAQPage"] },
    { path: "/admission-management-software", status: "draft", expectedSchemas: ["BreadcrumbList", "Service", "FAQPage"] },
    { path: "/erp-for-educational-institutes", status: "draft", expectedSchemas: ["BreadcrumbList", "Service", "FAQPage"] },
    { path: "/web-development-hyderabad", status: "draft", expectedSchemas: ["BreadcrumbList", "Service", "FAQPage"] },
    { path: "/production-management-software-pharma", status: "draft", expectedSchemas: ["BreadcrumbList", "Service", "FAQPage", "SoftwareApplication"] },
  ];

  const solutionStatuses = getSolutionStatuses();

  for (const sol of SOLUTION_PAGES) {
    const status = solutionStatuses[sol.path] || sol.status;
    const localUrl = `${BASE_URL}${sol.path}`;
    console.log(`\nTesting Solution: \x1b[33m${sol.path}\x1b[0m (Status: ${status})`);

    let html;
    try {
      const res = await fetch(localUrl);
      if (res.status === 200) {
        logPass(`HTTP 200 OK`);
        html = await res.text();
      } else {
        logFail(`Expected HTTP 200 OK but received ${res.status}`);
        continue;
      }
    } catch (err) {
      logFail(`Failed to fetch ${localUrl}: ${err.message}`);
      continue;
    }

    const inSitemap = sitemapUrls.some((u) => u.endsWith(sol.path));
    if (status === "draft") {
      if (!inSitemap) logPass(`Draft page correctly excluded from /sitemap.xml`);
      else logFail(`Draft page MUST NOT appear in /sitemap.xml`);

      const robotsMeta = extractAttr(html, /<meta[^>]*name=["']robots["'][^>]*>/i, "content");
      if (robotsMeta && robotsMeta.includes("noindex")) logPass(`Robots meta includes 'noindex' (${robotsMeta})`);
      else logFail(`Draft page missing 'noindex' in robots meta (got: ${robotsMeta})`);
    } else {
      if (inSitemap) logPass(`Live page correctly included in /sitemap.xml`);
      else logFail(`Live page MUST appear in /sitemap.xml`);
    }

    // Check title & desc uniqueness and lengths
    const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const decodedTitle = decodeHtmlEntities(titleMatch ? titleMatch[1].trim() : "");
    if (!decodedTitle || decodedTitle.length > 60) {
      logFail(`Solution title invalid/too long (${decodedTitle.length}): "${decodedTitle}"`);
    } else if (seenTitles.has(decodedTitle) && seenTitles.get(decodedTitle) !== sol.path) {
      logFail(`Duplicate title on ${sol.path} (matches ${seenTitles.get(decodedTitle)})`);
    } else {
      seenTitles.set(decodedTitle, sol.path);
      logPass(`Unique Title (${decodedTitle.length} chars): "${decodedTitle}"`);
    }

    const descMatch = html.match(/<meta\s+name=["']description["']\s+content=["']([\s\S]*?)["']/i) ||
      html.match(/<meta\s+content=["']([\s\S]*?)["']\s+name=["']description["']/i);
    const decodedDesc = decodeHtmlEntities(descMatch ? descMatch[1].trim() : "");
    if (decodedDesc.length < 70 || decodedDesc.length > 160) {
      logFail(`Description outside 70-160 chars (${decodedDesc.length}): "${decodedDesc}"`);
    } else if (seenDescriptions.has(decodedDesc) && seenDescriptions.get(decodedDesc) !== sol.path) {
      logFail(`Duplicate description on ${sol.path} (matches ${seenDescriptions.get(decodedDesc)})`);
    } else {
      seenDescriptions.set(decodedDesc, sol.path);
      logPass(`Unique Description (${decodedDesc.length} chars)`);
    }

    const h1Count = (html.match(/<h1(\s[^>]*)?>/gi) || []).length;
    if (h1Count === 1) logPass(`Single <h1> found`);
    else logFail(`Found ${h1Count} <h1> tags (expected exactly 1)`);

    if (html.includes('aria-label="Breadcrumb"')) logPass(`Visible Breadcrumb navigation present`);
    else logFail(`Missing visible Breadcrumb navigation`);

    const links = [...html.matchAll(/<a[^>]*href=["'](\/[^"']*)["'][^>]*>/gi)].map((m) => m[1]);
    const uniqueInternalLinks = new Set(links.filter((l) => !l.startsWith("/#")));
    if (uniqueInternalLinks.size >= 5) logPass(`Contains ${uniqueInternalLinks.size} internal links (>= 5 required)`);
    else logFail(`Only ${uniqueInternalLinks.size} internal links found (expected >= 5)`);

    const schemas = extractAllJsonLd(html);
    const discoveredTypes = new Set();
    schemas.forEach((s) => collectTypes(s, discoveredTypes));
    for (const exp of sol.expectedSchemas) {
      if (discoveredTypes.has(exp)) logPass(`JSON-LD schema @type '${exp}' found`);
      else logFail(`Missing expected JSON-LD schema @type '${exp}'`);
    }

    if (sol.expectedSchemas.includes("SoftwareApplication")) {
      const allSchemaText = JSON.stringify(schemas);
      if (allSchemaText.includes("aggregateRating") || allSchemaText.includes("ratingValue")) logFail(`SoftwareApplication schema MUST NOT have rating claims`);
      else logPass(`SoftwareApplication schema has no fake ratings`);
      if (allSchemaText.includes("offers") || allSchemaText.includes("price")) logFail(`SoftwareApplication schema MUST NOT have pricing claims`);
      else logPass(`SoftwareApplication schema has no pricing claims`);
      if (allSchemaText.toLowerCase().includes("gmp compliance")) logFail(`SoftwareApplication schema MUST NOT have GMP compliance claims`);
      else logPass(`SoftwareApplication schema clean of GMP compliance claims`);
    }

    // Avoid duplicate metric entries if live solution was already in sitemapUrls
    if (!sitemapUrls.some((u) => new URL(u).pathname === sol.path)) {
      auditSeoKeywordsFaqsAndTech({
        routePath: sol.path,
        html,
        title: decodedTitle,
        desc: decodedDesc,
        schemas,
      });
    }
  }

  // 6b. Verify Project Detail Pages (/projects/[slug])
  logSection("6b. Verifying Project Detail Pages (/projects/[slug])");
  const siteTsContent = fs.readFileSync(path.join(process.cwd(), "src", "content", "site.ts"), "utf8");
  const projectBlockMatch = siteTsContent.match(/projects:\s*\[([\s\S]*?)\],\s*\r?\n\s*projectsFaqs:/);
  const parsedProjects = [];
  if (projectBlockMatch) {
    const projMatches = [
      ...projectBlockMatch[1].matchAll(/id:\s*["']([^"']+)["'][\s\S]*?slug:\s*["']([^"']+)["'][\s\S]*?status:\s*["'](draft|live)["']/g),
    ];
    for (const m of projMatches) {
      parsedProjects.push({ id: m[1], slug: m[2], status: m[3], path: `/projects/${m[2]}` });
    }
  }

  if (parsedProjects.length !== 10) {
    logFail(`Expected 10 project entries parsed from src/content/site.ts, found ${parsedProjects.length}`);
  } else {
    logPass(`Parsed all ${parsedProjects.length} project slugs and status flags from src/content/site.ts`);
  }

  // Verify zero duplicated sentences between solution pages and project detail pages
  const projectsDetailContent = fs.readFileSync(path.join(process.cwd(), "src", "content", "projects-detail.ts"), "utf8");
  function extractLongSentences(tsSource) {
    const strings = [...tsSource.matchAll(/"([^"\r\n]{40,})"/g)].map((m) => m[1]);
    const sentences = new Set();
    for (const str of strings) {
      for (const s of str.split(/[.!?]+/)) {
        const norm = s.replace(/\s+/g, " ").trim().toLowerCase();
        if (norm.length >= 45 && !norm.includes("http") && !norm.includes("/")) {
          sentences.add(norm);
        }
      }
    }
    return sentences;
  }
  const solutionSentences = extractLongSentences(solutionConfigContent);
  const projectSentences = extractLongSentences(projectsDetailContent);
  const copiedSentences = [...projectSentences].filter((s) => solutionSentences.has(s));
  if (copiedSentences.length > 0) {
    logFail(`Copied sentence(s) found between solution pages and project pages: ${copiedSentences[0]}`);
  } else {
    logPass(`Zero sentences copied between solution pages and project pages`);
  }

  for (const proj of parsedProjects) {
    const localUrl = `${BASE_URL}${proj.path}`;
    console.log(`\nTesting Project: \x1b[33m${proj.path}\x1b[0m (Status: ${proj.status})`);

    let html;
    try {
      const res = await fetch(localUrl);
      if (res.status === 200) {
        logPass(`HTTP 200 OK`);
        html = await res.text();
      } else {
        logFail(`Expected HTTP 200 OK for ${proj.path}, got ${res.status}`);
        continue;
      }
    } catch (err) {
      logFail(`Failed to fetch ${localUrl}: ${err.message}`);
      continue;
    }

    const inSitemap = sitemapUrls.some((u) => u.endsWith(proj.path));
    const inLlms = llmsText.includes(proj.path);
    const inRss = rssXml.includes(proj.path);

    if (proj.status === "draft") {
      if (!inSitemap) logPass(`Draft project excluded from /sitemap.xml`);
      else logFail(`Draft project MUST NOT appear in /sitemap.xml`);

      if (!inLlms) logPass(`Draft project excluded from /llms.txt`);
      else logFail(`Draft project MUST NOT appear in /llms.txt`);

      if (!inRss) logPass(`Draft project excluded from /blogs/feed.xml`);
      else logFail(`Draft project MUST NOT appear in /blogs/feed.xml`);

      if (!internalLinksToCheck.has(proj.path)) logPass(`Draft project unlinked from live pages`);
      else logFail(`Draft project MUST NOT be linked from live pages`);

      const robotsMeta = extractAttr(html, /<meta[^>]*name=["']robots["'][^>]*>/i, "content");
      if (robotsMeta && robotsMeta.includes("noindex")) logPass(`Robots meta includes 'noindex' (${robotsMeta})`);
      else logFail(`Draft project missing 'noindex' in robots meta (got: ${robotsMeta})`);
    } else {
      if (inSitemap) logPass(`Live project included in /sitemap.xml`);
      else logFail(`Live project MUST appear in /sitemap.xml`);

      if (inLlms) logPass(`Live project included in /llms.txt`);
      else logFail(`Live project MUST appear in /llms.txt`);

      if (inRss) logPass(`Live project included in /blogs/feed.xml`);
      else logFail(`Live project MUST appear in /blogs/feed.xml`);
    }

    const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const decodedTitle = decodeHtmlEntities(titleMatch ? titleMatch[1].trim() : "");
    if (!decodedTitle || decodedTitle.length > 60) {
      logFail(`Project title invalid/too long (${decodedTitle.length}): "${decodedTitle}"`);
    } else if (seenTitles.has(decodedTitle) && seenTitles.get(decodedTitle) !== proj.path) {
      logFail(`Duplicate title on ${proj.path} (matches ${seenTitles.get(decodedTitle)})`);
    } else {
      seenTitles.set(decodedTitle, proj.path);
      logPass(`Unique Title (${decodedTitle.length} chars): "${decodedTitle}"`);
    }

    const descMatch = html.match(/<meta\s+name=["']description["']\s+content=["']([\s\S]*?)["']/i) ||
      html.match(/<meta\s+content=["']([\s\S]*?)["']\s+name=["']description["']/i);
    const decodedDesc = decodeHtmlEntities(descMatch ? descMatch[1].trim() : "");
    if (decodedDesc.length < 70 || decodedDesc.length > 160) {
      logFail(`Description outside 70-160 chars (${decodedDesc.length}): "${decodedDesc}"`);
    } else if (seenDescriptions.has(decodedDesc) && seenDescriptions.get(decodedDesc) !== proj.path) {
      logFail(`Duplicate description on ${proj.path} (matches ${seenDescriptions.get(decodedDesc)})`);
    } else {
      seenDescriptions.set(decodedDesc, proj.path);
      logPass(`Unique Description (${decodedDesc.length} chars)`);
    }

    const h1Count = (html.match(/<h1(\s[^>]*)?>/gi) || []).length;
    if (h1Count === 1) logPass(`Single <h1> found`);
    else logFail(`Found ${h1Count} <h1> tags (expected exactly 1)`);

    if (html.includes('aria-label="Breadcrumb"')) logPass(`Visible Breadcrumb navigation present`);
    else logFail(`Missing visible Breadcrumb navigation`);

    const schemas = extractAllJsonLd(html);
    const discoveredTypes = new Set();
    schemas.forEach((s) => collectTypes(s, discoveredTypes));
    if (discoveredTypes.has("BreadcrumbList")) logPass(`JSON-LD schema @type 'BreadcrumbList' found`);
    else logFail(`Missing JSON-LD schema @type 'BreadcrumbList'`);

    const hasAppOrService = discoveredTypes.has("SoftwareApplication") || discoveredTypes.has("Service");
    if (hasAppOrService) logPass(`JSON-LD SoftwareApplication/Service schema found`);
    else logFail(`Missing SoftwareApplication or Service JSON-LD schema`);

    if (discoveredTypes.has("FAQPage")) logPass(`JSON-LD schema @type 'FAQPage' found`);
    else logFail(`Missing JSON-LD schema @type 'FAQPage'`);

    const schemaStr = JSON.stringify(schemas);
    if (schemaStr.includes("aggregateRating") || schemaStr.includes("ratingValue")) {
      logFail(`Project JSON-LD MUST NOT include rating claims`);
    } else if (schemaStr.includes('"offers"') || schemaStr.includes('"price"')) {
      logFail(`Project JSON-LD MUST NOT include pricing claims`);
    } else {
      logPass(`Project JSON-LD free of ratings and prices`);
    }

    // Zero tech stack terms
    const visibleFull = stripTagsAndNormalize(html);
    const mainWords = extractMainContentText(html).split(/\s+/).filter(Boolean);
    const wordsFull = visibleFull.split(/\s+/).filter(Boolean);
    const combinedTechText = `${visibleFull} ${decodedTitle} ${decodedDesc} ${schemaStr}`;
    const techHits = findForbiddenTechMentions(combinedTechText);
    if (techHits.length > 0) {
      logFail(`Forbidden tech stack mentions on ${proj.path}: ${techHits.join(", ")}`);
    } else {
      logPass(`Zero tech stack mentions on ${proj.path}`);
    }

    // Word count check (600 to 900 words)
    if (mainWords.length >= 600 && mainWords.length <= 900) {
      logPass(`Main word count within 600-900: ${mainWords.length} words (full HTML text: ${wordsFull.length})`);
    } else {
      logFail(`Main word count ${mainWords.length} outside 600-900 range on ${proj.path} (full: ${wordsFull.length})`);
    }

    // 4 visible FAQs matching FAQPage JSON-LD verbatim & unique site-wide
    const visibleFaqs = extractVisibleFaqItems(html);
    const jsonLdFaqs = extractFaqJsonLdItems(schemas);
    if (visibleFaqs.length >= 4) {
      logPass(`Visible <details> FAQ count ${visibleFaqs.length} (>= 4 required)`);
    } else {
      logFail(`Expected >= 4 visible FAQs on ${proj.path}, found ${visibleFaqs.length}`);
    }
    if (jsonLdFaqs.length !== visibleFaqs.length) {
      logFail(`FAQPage JSON-LD count (${jsonLdFaqs.length}) != visible FAQ count (${visibleFaqs.length}) on ${proj.path}`);
    } else if (visibleFaqs.length > 0) {
      let mismatch = false;
      for (let i = 0; i < visibleFaqs.length; i++) {
        const v = visibleFaqs[i];
        const j = jsonLdFaqs[i];
        if (v.question !== j.question || v.answer !== j.answer) {
          logFail(`FAQ #${i + 1} visible vs JSON-LD mismatch on ${proj.path}`);
          mismatch = true;
        }
        const qNorm = v.question.toLowerCase();
        if (globalSeenFaqQuestions.has(qNorm)) {
          logFail(`Duplicate FAQ question on ${proj.path} (also on ${globalSeenFaqQuestions.get(qNorm)}): "${v.question}"`);
        } else {
          globalSeenFaqQuestions.set(qNorm, proj.path);
        }
      }
      if (!mismatch) {
        logPass(`All ${visibleFaqs.length} FAQs match FAQPage JSON-LD verbatim & are unique site-wide`);
      }
    }

    if (!sitemapUrls.some((u) => new URL(u).pathname === proj.path)) {
      pageMetricsReport.push({
        path: proj.path,
        words: mainWords.length,
        faqs: visibleFaqs.length,
        density: "n/a",
      });
    }
  }

  // 7. Verify /technology Permanent Redirect to /services
  logSection("7. Verifying /technology Permanent Redirect to /services");
  try {
    const res = await fetch(`${BASE_URL}/technology`, { redirect: "manual" });
    if (res.status === 308 || res.status === 301) {
      const loc = res.headers.get("location");
      if (loc === "/services" || loc === `${BASE_URL}/services`) {
        logPass(`/technology successfully redirects permanently (HTTP ${res.status}) to ${loc}`);
      } else {
        logFail(`/technology redirects to ${loc}, expected /services`);
      }
    } else {
      logFail(`/technology returned status ${res.status}, expected 308/301 redirect to /services`);
    }
  } catch (err) {
    logFail(`Failed to verify /technology redirect: ${err.message}`);
  }

  // Page Metrics Summary Table
  logSection("8. Page Word Count, FAQ Count & Keyword Density Summary");
  console.log("Route                                     | Words | FAQs | Density");
  console.log("------------------------------------------|-------|------|--------");
  for (const row of pageMetricsReport) {
    console.log(
      `${row.path.padEnd(42)}| ${String(row.words).padStart(5)} | ${String(row.faqs).padStart(4)} | ${row.density}`
    );
  }

  stopServer();
  console.log("\n==============================================");
  if (totalErrors === 0) {
    console.log(`\x1b[32m✔ ALL SEO AUDIT CHECKS PASSED PERFECTLY!\x1b[0m`);
    console.log("==============================================\n");
    process.exit(0);
  } else {
    console.error(`\x1b[31m✖ SEO AUDIT FAILED WITH ${totalErrors} ERROR(S)!\x1b[0m`);
    console.log("==============================================\n");
    process.exit(1);
  }
}

runAudit().catch((err) => {
  console.error("Fatal audit script crash:", err);
  stopServer();
  process.exit(1);
});
