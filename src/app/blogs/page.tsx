import { pageMetadata } from "@/lib/seo";
import { getAllPosts } from "@/lib/blog";
import Blogs from "./client";

export const metadata = pageMetadata({
  title: "Engineering & Systems Insights | ZYXEN Blog",
  description:
    "Practical guides from ZYXEN on custom software engineering, website speed, aviation academy software, and manufacturing tracking systems.",
  path: "/blogs",
  absoluteTitle: true,
});

export default function Page() {
  const posts = getAllPosts().map(({ content: _content, ...rest }) => rest);
  return <Blogs posts={posts} />;
}
