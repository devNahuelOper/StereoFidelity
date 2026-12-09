const merge = require("webpack-merge");
const common = require("./webpack.common.js");

module.exports = merge(common, {
  mode: "development",
  devtool: "inline-source-map",
  devServer: {
    static: { directory: "./", watch: true },
    client: { overlay: false },
    open: { app: { name: "Google Chrome" } },
    headers: {
      "Access-Control-Allow-Origin": "*",
    },
  },
});
