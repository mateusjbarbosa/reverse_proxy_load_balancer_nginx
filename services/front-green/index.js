import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const server = http.createServer((_, res) => {
  res.writeHead(200, { "Content-Type": "text/html" });

  fs.readFile(path.join("index.html"), (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end("404 Not Found");
    } else {
      res.end(data);
    }
  });
});

server.listen(3000, () => {
  console.log(`front-green server is running!`);
});
