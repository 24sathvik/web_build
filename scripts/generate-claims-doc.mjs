import fs from "node:fs";

function extractVerifyLines(filePath) {
  const lines = fs.readFileSync(filePath, "utf8").split("\n");
  const results = [];
  lines.forEach((line, idx) => {
    if (line.includes("// VERIFY")) {
      const match = line.match(/\/\/\s*VERIFY(?::\s*(.*))?$/);
      const note = match && match[1] ? match[1].trim() : "";
      let content = line.replace(/\/\/\s*VERIFY.*$/, "").trim();
      content = content.replace(/^['"`]|['"`,]+$/g, "").trim();
      results.push({ lineNum: idx + 1, content, note, file: filePath });
    }
  });
  return results;
}

function findLineNumber(filePath, regex) {
  const lines = fs.readFileSync(filePath, "utf8").split("\n");
  for (let i = 0; i < lines.length; i++) {
    if (regex.test(lines[i])) return i + 1;
  }
  return Infinity;
}

const siteVerifies = extractVerifyLines("src/content/site.ts");
const solutionVerifies = extractVerifyLines("src/content/solutions.ts");
const projectDetailVerifies = extractVerifyLines("src/content/projects-detail.ts");
const blogVerifies = extractVerifyLines("src/app/blogs/[slug]/page.tsx");

const siteBounds = {
  aboutStart: findLineNumber("src/content/site.ts", /^\s*about:\s*\{/),
  servicesStart: findLineNumber("src/content/site.ts", /^\s*servicesIntro:\s*\{/),
  projectsStart: findLineNumber("src/content/site.ts", /^\s*projectGroups:\s*\{/),
  aviationStart: findLineNumber("src/content/site.ts", /^\s*aviation:\s*\{/),
  contactStart: findLineNumber("src/content/site.ts", /^\s*contactPage:\s*\{/),
};

const solBounds = {
  feeStart: findLineNumber("src/content/solutions.ts", /slug:\s*"fee-and-finance-software-for-academies"/),
  admissionStart: findLineNumber("src/content/solutions.ts", /slug:\s*"admission-management-software"/),
  erpStart: findLineNumber("src/content/solutions.ts", /slug:\s*"erp-for-educational-institutes"/),
  webStart: findLineNumber("src/content/solutions.ts", /slug:\s*"web-development-hyderabad"/),
  pharmaStart: findLineNumber("src/content/solutions.ts", /slug:\s*"production-management-software-pharma"/),
};

const groups = {
  "Home Page (`/`)": [],
  "About Page (`/about`)": [],
  "Services Page (`/services`)": [],
  "Projects Page (`/projects`)": [],
  "Aviation Academy Software Page (`/aviation-academy-software`)": [],
  "Contact Page (`/contact`)": [],
  "Solution: Aviation Exam Portal Software (`/aviation-exam-portal-software`)": [],
  "Solution: Fee & Finance Software for Academies (`/fee-and-finance-software-for-academies`)": [],
  "Solution: Admission Management Software (`/admission-management-software`)": [],
  "Solution: ERP for Educational Institutes (`/erp-for-educational-institutes`)": [],
  "Solution: Website Development Hyderabad (`/web-development-hyderabad`)": [],
  "Solution: Pharma Production Management Software (`/production-management-software-pharma`)": [],
  "Project Detail Pages (`/projects/[slug]`)": [],
  "Blog Post Template CTA (`/blogs/[slug]`)": [],
};

for (const item of siteVerifies) {
  if (item.lineNum < siteBounds.aboutStart) {
    groups["Home Page (`/`)"].push(item);
  } else if (item.lineNum < siteBounds.servicesStart) {
    groups["About Page (`/about`)"].push(item);
  } else if (item.lineNum < siteBounds.projectsStart) {
    groups["Services Page (`/services`)"].push(item);
  } else if (item.lineNum < siteBounds.aviationStart) {
    groups["Projects Page (`/projects`)"].push(item);
  } else if (item.lineNum < siteBounds.contactStart) {
    groups["Aviation Academy Software Page (`/aviation-academy-software`)"].push(item);
  } else {
    groups["Contact Page (`/contact`)"].push(item);
  }
}

for (const item of solutionVerifies) {
  if (item.lineNum < solBounds.feeStart) {
    groups["Solution: Aviation Exam Portal Software (`/aviation-exam-portal-software`)"].push(item);
  } else if (item.lineNum < solBounds.admissionStart) {
    groups["Solution: Fee & Finance Software for Academies (`/fee-and-finance-software-for-academies`)"].push(item);
  } else if (item.lineNum < solBounds.erpStart) {
    groups["Solution: Admission Management Software (`/admission-management-software`)"].push(item);
  } else if (item.lineNum < solBounds.webStart) {
    groups["Solution: ERP for Educational Institutes (`/erp-for-educational-institutes`)"].push(item);
  } else if (item.lineNum < solBounds.pharmaStart) {
    groups["Solution: Website Development Hyderabad (`/web-development-hyderabad`)"].push(item);
  } else {
    groups["Solution: Pharma Production Management Software (`/production-management-software-pharma`)"].push(item);
  }
}

for (const item of projectDetailVerifies) {
  groups["Project Detail Pages (`/projects/[slug]`)"].push(item);
}

for (const item of blogVerifies) {
  groups["Blog Post Template CTA (`/blogs/[slug]`)"].push(item);
}

let totalClaims = 0;
for (const list of Object.values(groups)) {
  totalClaims += list.length;
}

let markdown = `# ZYXEN Product & Capability Claims Review Checklist

> **Purpose:** Internal audit checklist of all capability claims, performance statements, and product feature assertions across the website. Each item corresponds to a \`// VERIFY\` tag in the codebase.
> **Total Claims Listed:** ${totalClaims}
> **Instructions for Reviewer:** Check (\`- [x]\`) each claim once verified with the engineering/delivery team or customer contracts. If a claim cannot be verified, delete or hedge it in the source file.

`;

for (const [groupName, items] of Object.entries(groups)) {
  if (items.length === 0) continue;
  markdown += `## ${groupName} (${items.length} claims)\n\n`;
  for (const item of items) {
    const noteText = item.note ? ` — *Verification Target:* ${item.note}` : "";
    let preview = item.content;
    if (preview.length > 140) {
      preview = preview.slice(0, 137) + "...";
    }
    markdown += `- [ ] \`${item.file}:${item.lineNum}\` ${preview}${noteText}\n`;
  }
  markdown += "\n";
}

fs.mkdirSync("docs", { recursive: true });
fs.writeFileSync("docs/claims-review.md", markdown);
console.log(`Successfully generated docs/claims-review.md with ${totalClaims} claims across ${Object.keys(groups).length} sections.`);
