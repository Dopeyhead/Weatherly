
module.exports = function(eleventyConfig) {

  // Copy website assets into the generated website
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/images");
  eleventyConfig.addPassthroughCopy("src/js");
  // Ignore the html files
  eleventyConfig.ignores.add("src/index.html");
  eleventyConfig.ignores.add("src/city-focus-*.html");

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data"
    },

    templateFormats: ["njk", "html"],

    htmlTemplateEngine: "njk"
  };
};
