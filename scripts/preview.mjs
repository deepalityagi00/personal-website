import http from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";

const root = path.join(process.cwd(), "out");
const port = Number(process.env.PORT || 3000);

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
};

const server = http.createServer(async (request, response) => {
  const urlPath = request.url === "/" ? "/index.html" : request.url ?? "/index.html";
  const normalizedPath = decodeURIComponent(urlPath.split("?")[0]);
  const filePath = path.join(root, normalizedPath);

  try {
    const fileInfo = await stat(filePath);
    const finalPath = fileInfo.isDirectory()
      ? path.join(filePath, "index.html")
      : filePath;
    const contents = await readFile(finalPath);
    const extension = path.extname(finalPath);

    response.writeHead(200, {
      "Content-Type": contentTypes[extension] ?? "application/octet-stream",
    });
    response.end(contents);
  } catch {
    try {
      const fallback = await readFile(path.join(root, normalizedPath, "index.html"));
      response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      response.end(fallback);
    } catch {
      response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("Not found");
    }
  }
});

server.listen(port, () => {
  console.log(`Preview server running at http://localhost:${port}`);
});
