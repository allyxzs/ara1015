# ARA 1015 — Monitor de Clima Urbano

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

> Acompanhe ilhas de calor, umidade, vento e alertas por bairro.

## O que faz

Acompanha indicadores e alertas de clima urbano: índice de ilha de calor por bairro a partir de temperatura, umidade, vento e área verde.

![print](assets/print.png)

## Exemplo da demo

```bash
./bin/ara1015 demo
./bin/ara1015 clima exemplo/clima.json
```

```json
{
  "agente": "ara1015",
  "resumo": {"total": 6, "maisQuente": "Zona Industrial"}
}
```

## Gráfico gerado pelo próprio código

![grafico](assets/grafico.svg)

```bash
./bin/ara1015 grafico assets/grafico.svg
```

## Como rodar

```bash
./bin/ara1015 serve   # http://127.0.0.1:10150
./bin/ara1015 --version
```

Idioma: TypeScript (standard library only, zero dependencies). The web interface is complete in English, Portuguese and Spanish, with a visible EN/PT/ES selector, saved preference (localStorage) and English by default.

## API

- `GET /api/health` → `{"ok":true,"agente":"ara1015","porta":10150}`
- `GET /api/demo`
- `POST /api/clima` (see `exemplo/clima.json`)

## Testes

```bash
make check
```

Tests cover the core logic, the deterministic chart, the three interface languages (same i18n keys in EN/PT/ES, selector, saved preference) and the three linked READMEs.

## Privacidade

Local e privado: o servidor escuta só em `127.0.0.1`, usa só a biblioteca padrão, sem rede externa, CDN ou telemetria, e os dados da demo são fictícios e fixos (data de referência 2026-12-17).

## Limites honestos

Os dados da demo são fictícios e fixos; não é previsão do tempo nem alerta oficial de calor.

## Licença

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
