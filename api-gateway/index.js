const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();

app.use("/", createProxyMiddleware({
  target: "http://item-service:8081",
  changeOrigin: true,
  // ensure the upstream receives the /items prefix
  pathRewrite: { "^/items": "/items" }
}));

app.use("/", createProxyMiddleware({
  target: "http://order-service:8082",
  changeOrigin: true
}));

app.use("/", createProxyMiddleware({
  target: "http://payment-service:8083",
  changeOrigin: true
}));

app.listen(8080, () => {
  console.log("API Gateway running on port 8080");
});