import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";

const server = http.createServer((_, res) => {
  res.writeHead(200, { "Content-Type": "text/html" });

  fs.readFile(path.join("index.html"), "utf8", (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end("404 Not Found");
    } else {
      const htmlWithHostname = data.replace("{{HOSTNAME}}", os.hostname());
      res.end(htmlWithHostname);
    }
  });
});

server.listen(3000, () => {
  console.log(`front-green server is running!`);
});
