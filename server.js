const express = require("express");
const path = require("path");

const app = express();
const port = Number(process.env.PORT || 8080);

app.get(["/services", "/services.html"], function (req, res) {
  res.redirect(301, "/work.html");
});

app.get(["/audit", "/audit.html"], function (req, res) {
  res.redirect(301, "/contact.html");
});

app.use(express.static(path.join(__dirname), { extensions: ["html"] }));

app.listen(port, function () {
  console.log("Server running on http://localhost:" + port);
});
