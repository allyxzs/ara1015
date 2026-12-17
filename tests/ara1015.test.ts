import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { demo, clima, graficoSvg, indice, BAIRROS } from "../src/core.ts";
import { PAGINA } from "../src/pagina.ts";

test("demo", () => {
  const d = demo();
  assert.equal(d.agente, "ara1015");
  assert.equal(d.bairros.length, 6);
  assert.equal(d.resumo.maisQuente, "Zona Industrial");
});
test("indice e filtro", () => {
  assert.ok(indice(BAIRROS[4]) > indice(BAIRROS[3]));
  assert.equal(clima({ minTemp: 34 }).bairros.length, 2);
});
test("grafico deterministico", () => {
  const s = graficoSvg();
  assert.ok(s.startsWith("<svg"));
  assert.equal(s, graficoSvg());
});
test("trilingue: mesmas chaves en/pt/es, seletor e preferencia", () => {
  for (const k of ["title", "slogan", "run", "temp", "humidity", "wind", "green", "heat", "alert", "neighborhoods", "local", "limits", "demo", "skyline"]) {
    assert.ok(PAGINA.split('"' + k + '":').length - 1 >= 3, k);
  }
  for (const s of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage", "ara1015-lang"])
    assert.ok(PAGINA.includes(s), s);
});
test("readmes trilingues linkados", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const txt = readFileSync(new URL("../" + f, import.meta.url), "utf-8");
    for (const l of ["README.md", "README.pt-BR.md", "README.es.md", "assets/demo.gif"])
      assert.ok(txt.includes(l), f + " " + l);
  }
});
