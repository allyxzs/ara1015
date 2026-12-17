// ARA 1015 Urban Climate Monitor core (Node 22+ type stripping, zero deps).
export const PORTA = 10150;
export const VERSAO = "1.0.0";
export interface Bairro { nome: string; temperatura: number; umidade: number; vento: number; verde: number; }
export const BAIRROS: Bairro[] = [{"nome": "Centro", "temperatura": 34.2, "umidade": 48, "vento": 9, "verde": 8}, {"nome": "Jardins", "temperatura": 30.1, "umidade": 58, "vento": 14, "verde": 38}, {"nome": "Porto", "temperatura": 31.6, "umidade": 71, "vento": 22, "verde": 15}, {"nome": "Alto da Serra", "temperatura": 27.4, "umidade": 64, "vento": 18, "verde": 52}, {"nome": "Zona Industrial", "temperatura": 35.8, "umidade": 42, "vento": 7, "verde": 5}, {"nome": "Lagoa", "temperatura": 29.3, "umidade": 76, "vento": 16, "verde": 44}];
export function indice(b: Bairro): number {
  return Math.round((b.temperatura + (100 - b.umidade) * 0.03 - b.vento * 0.12 - b.verde * 0.05) * 10) / 10;
}
export function alerta(i: number): string {
  return i >= 36 ? "critical" : i >= 33 ? "high" : i >= 30 ? "moderate" : "low";
}
export function enriquecer(bs: Bairro[] = BAIRROS) {
  return bs.map((b) => { const i = indice(b); return { ...b, indice: i, alerta: alerta(i) }; });
}
export function demo() {
  const bairros = enriquecer();
  return { agente: "ara1015", referencia: "2026-12-17", bairros,
    resumo: { total: bairros.length, maisQuente: bairros.reduce((a, b) => b.indice > a.indice ? b : a).nome,
      alertas: bairros.filter((b) => b.alerta === "high" || b.alerta === "critical").length } };
}
export function clima(payload: { minTemp?: number }) {
  const min = typeof payload?.minTemp === "number" ? payload.minTemp : 0;
  const bairros = enriquecer().filter((b) => b.temperatura >= min);
  return { agente: "ara1015", minTemp: min, bairros };
}
export function graficoSvg(): string {
  const bs = enriquecer();
  const bars = bs.map((b, i) => {
    const h = Math.round(240 * b.temperatura / 40); const x = 50 + i * 96;
    const cor = b.alerta === "critical" ? "#ef4444" : b.alerta === "high" ? "#f97316" : "#fbbf24";
    return `<rect x="${x}" y="${300 - h}" width="62" height="${h}" rx="8" fill="${cor}"/><text x="${x + 31}" y="325" text-anchor="middle" fill="#eef2ff" font-family="sans-serif" font-size="12">${b.nome}</text><text x="${x + 31}" y="${290 - h}" text-anchor="middle" fill="#fde68a" font-family="sans-serif" font-size="13">${b.temperatura}</text>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 350"><rect width="640" height="350" fill="#120d04"/><text x="50" y="40" fill="#eef2ff" font-family="sans-serif" font-size="22" font-weight="bold">Urban temperature by neighborhood (C)</text>${bars}</svg>\n`;
}
