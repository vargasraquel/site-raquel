const syntaxHighlight = require("@11ty/eleventy-plugin-syntaxhighlight")

module.exports = (config) => {
  config.addPlugin(syntaxHighlight);
  config.addPassthroughCopy('src/images');
  config.addPassthroughCopy({"src/assets": "assets"})
  config.addPlugin(require('@11ty/eleventy-navigation'));
  config.setTemplateFormats(["jpg", "png", "webp", "md", "njk"]);
  // future blog configuration re:pagination
  /* 
    config.setFrontMatterParsingOptions({
    excerpt: true,
    excerpt_separator: "<!-- excerpt -->"
  });
  */
  // reload the browser when Sass rewrites the CSS
  config.setServerOptions({
    watch: ['dist/css/**/*.css'],
  });

  return {
    dir: {
      input: "src",
      output: "dist",
    }
  }
}