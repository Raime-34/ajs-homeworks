module.exports = {
  entry: {
    main: "./index.js",
  },
  output: {
    html: true,
    htmlFilename: "index.html",
  },
  experiments: {
    html: true,
    css: true,
  },
  module: {
    parser: {
      "css/auto": {
        exportType: "text",
      },
    },
  },
  devServer: {
    hot: false,
    client: false,
  },
};
