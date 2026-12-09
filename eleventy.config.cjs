module.exports = function (eleventyConfig) {
    eleventyConfig.addPassthroughCopy("styles.css")
    eleventyConfig.addPassthroughCopy("script.js")
    eleventyConfig.addPassthroughCopy("images");
    
    eleventyConfig.addPassthroughCopy("CNAME")
    eleventyConfig.addPassthroughCopy("favicon.ico")
    eleventyConfig.addPassthroughCopy("robots.txt")

    return {
        dir: {
            input: ".",
            output: "_site"
        }
    }
}