const http = require("http");
const url = require("url");
const { login } = require("./auth");

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);

  if (parsedUrl.pathname === "/login" && req.method === "GET") {
    const username = parsedUrl.query.username;
    const password = parsedUrl.query.password;

    const result = login(username, password);

    res.writeHead(200, { "Content-Type": "text/plain" });
    return res.end(result);
  }

  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Welcome to Chris  web app!");
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
