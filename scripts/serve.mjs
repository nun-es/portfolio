import { spawn } from "node:child_process";
import { createReadStream, existsSync, watch } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import {
  dirname,
  extname,
  isAbsolute,
  relative,
  resolve,
  sep,
} from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const output = resolve(root, process.env.OUTPUT_DIR || "dist");
const args = process.argv.slice(2);
const portArg = args.indexOf("--port");
const port = Number(
  portArg >= 0 ? args[portArg + 1] : process.env.PORT || 4173,
);
const watchMode = args.includes("--watch");
const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".pdf": "application/pdf",
  ".mp4": "video/mp4",
};

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("Informe uma porta válida entre 1 e 65535.");
}

function build() {
  return new Promise((resolveBuild, rejectBuild) => {
    const child = spawn(process.execPath, ["scripts/build.mjs"], {
      cwd: root,
      stdio: "inherit",
    });
    child.on("error", rejectBuild);
    child.on("exit", (code) =>
      code === 0
        ? resolveBuild()
        : rejectBuild(new Error(`Build encerrou com código ${code}.`)),
    );
  });
}

if (watchMode) await build();
if (!existsSync(output))
  throw new Error("Execute npm run build antes de iniciar o preview.");

const basePath = process.env.SITE_URL
  ? new URL(process.env.SITE_URL).pathname.replace(/\/$/, "")
  : "";
const server = createServer(async (request, response) => {
  if (!["GET", "HEAD"].includes(request.method)) {
    response.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(
      new URL(request.url, "http://localhost").pathname,
    );
  } catch {
    response
      .writeHead(400, { "Content-Type": "text/plain; charset=utf-8" })
      .end("Endereço inválido.");
    return;
  }
  if (
    basePath &&
    (pathname === basePath || pathname.startsWith(`${basePath}/`))
  ) {
    pathname = pathname.slice(basePath.length) || "/";
  }
  let file = resolve(output, `.${pathname}`);
  const pathFromOutput = relative(output, file);
  if (
    pathname.includes("\0") ||
    pathFromOutput === ".." ||
    pathFromOutput.startsWith(`..${sep}`) ||
    isAbsolute(pathFromOutput)
  ) {
    response
      .writeHead(403, { "Content-Type": "text/plain; charset=utf-8" })
      .end("Acesso negado.");
    return;
  }

  let status = 200;
  try {
    if ((await stat(file)).isDirectory()) {
      if (!pathname.endsWith("/")) {
        response.writeHead(308, { Location: `${basePath}${pathname}/` }).end();
        return;
      }
      file = resolve(file, "index.html");
    }
    await stat(file);
  } catch {
    file = resolve(output, "404.html");
    status = 404;
    if (!existsSync(file)) {
      response
        .writeHead(404, { "Content-Type": "text/plain; charset=utf-8" })
        .end("Página não encontrada.");
      return;
    }
  }

  response.writeHead(status, {
    "Content-Type": mimeTypes[extname(file)] || "application/octet-stream",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
  });
  if (request.method === "HEAD") response.end();
  else
    createReadStream(file)
      .on("error", () => response.destroy())
      .pipe(response);
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Portfólio disponível em http://127.0.0.1:${port}${basePath}/`);
});

let watcher;
let debounce;
let building = false;
let pending = false;

async function rebuild() {
  if (building) {
    pending = true;
    return;
  }
  building = true;
  try {
    await build();
  } catch (error) {
    console.error(error.message);
  } finally {
    building = false;
    if (pending) {
      pending = false;
      await rebuild();
    }
  }
}

if (watchMode) {
  watcher = watch(root, { recursive: true }, (_event, filename) => {
    if (!filename || !/^(src|scripts|assets)(\/|$)/.test(filename)) return;
    if (!/\.(m?js|css|html|json|svg|webp|png|jpe?g|woff2)$/.test(filename))
      return;
    clearTimeout(debounce);
    debounce = setTimeout(rebuild, 150);
  });
}

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => {
    clearTimeout(debounce);
    watcher?.close();
    server.close(() => process.exit(0));
  });
}
