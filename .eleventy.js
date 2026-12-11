
module.exports = function(eleventyConfig) {

  // Copy website assets into the generated website
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/images");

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
