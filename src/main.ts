import { createServer } from "node:http";
import { readFileSync, writeFileSync } from "node:fs";
import { demo, clima, graficoSvg, PORTA, VERSAO } from "./core.ts";
import { PAGINA } from "./pagina.ts";

function serve(): void {
  const server = createServer((req, res) => {
    const send = (code: number, body: string, ctype = "application/json") => {
      res.writeHead(code, { "Content-Type": ctype + "; charset=utf-8" }); res.end(body);
    };
    if (req.method === "GET" && req.url === "/") return send(200, PAGINA, "text/html");
    if (req.method === "GET" && req.url === "/api/health")
      return send(200, JSON.stringify({ ok: true, agente: "ara1015", porta: PORTA }));
    if (req.method === "GET" && req.url === "/api/demo") return send(200, JSON.stringify(demo()));
    if (req.method === "POST" && req.url === "/api/clima") {
      let data = ""; req.on("data", (c) => data += c);
      req.on("end", () => {
        try { send(200, JSON.stringify(clima(JSON.parse(data || "{}")))); }
        catch { send(400, JSON.stringify({ erro: "invalid json" })); }
      });
      return;
    }
    send(404, JSON.stringify({ erro: "not found" }));
  });
  server.listen(PORTA, "127.0.0.1", () => console.log(`ara1015 http://127.0.0.1:${PORTA}`));
}

const raw = process.argv.slice(2);
const args: string[] = [];
for (let i = 0; i < raw.length; i++) { if (raw[i] === "--lang") { i++; continue; } args.push(raw[i]); }
const cmd = args[0] ?? "demo";
if (cmd === "--version") console.log(`ara1015 ${VERSAO}`);
else if (cmd === "demo") console.log(JSON.stringify(demo(), null, 2));
else if (cmd === "clima") {
  const payload = args[1] ? JSON.parse(readFileSync(args[1], "utf-8")) : {};
  console.log(JSON.stringify(clima(payload), null, 2));
} else if (cmd === "grafico") {
  if (args[1]) writeFileSync(args[1], graficoSvg()); else process.stdout.write(graficoSvg());
} else if (cmd === "serve") serve();
else { console.error("usage: ara1015 demo|clima <file>|grafico [file]|serve|--version"); process.exit(2); }
