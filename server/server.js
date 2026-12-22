const http = require("http");
const fs = require("fs");
const path = require("path");
const { searchTrains } = require("./search");

const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");

  if (url.pathname === "/api/trains") {
    const trains = searchTrains(url.searchParams.get("from"), url.searchParams.get("to"));
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(trains));
  } else {
    const file = url.pathname === "/results.html" ? "results.html" : "index.html";
    const page = path.join(__dirname, "../client", file);
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(fs.readFileSync(page));
  }
});

server.listen(3000, () => console.log("Open http://localhost:3000"));