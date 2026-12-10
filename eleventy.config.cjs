module.exports = function (eleventyConfig) {
    eleventyConfig.addPassthroughCopy("assets")   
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