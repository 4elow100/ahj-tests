const webpack = require("webpack");
const WebpackDevServer = require("webpack-dev-server");
const config = require("../webpack.config");

async function startServer() {
  const compiler = webpack(config);
  const server = new WebpackDevServer(
    {
      port: 9000,
      host: "localhost",
      static: config.output.path,
      open: false,
    },
    compiler,
  );

  await server.start();

  if (process.send) process.send("ok");
}

startServer();
