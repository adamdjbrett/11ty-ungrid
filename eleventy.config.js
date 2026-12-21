import { readFileSync } from "node:fs";

export default function(eleventyConfig) {
  // Copy assets
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("public");

  // The repo README was rendered as /README/ before the move to src/; keep that URL.
  eleventyConfig.addTemplate("README.md", readFileSync("README.md", "utf8"), { permalink: "/README/index.html" });

  // Add filters
  eleventyConfig.addFilter("readableDate", dateObj => {
    return new Date(dateObj).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  });

  eleventyConfig.addFilter("slugify", str => {
    return str
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "");
  });

  // Collection for blog posts
  eleventyConfig.addCollection("posts", (collection) => {
    return collection
      .getFilteredByGlob("src/content/blog/**/*.md")
      .sort((a, b) => b.date - a.date);
  });

  return {
    dir: {
      input: "src",
      output: "_site",
    },
    templateFormats: ["md", "njk"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
};
