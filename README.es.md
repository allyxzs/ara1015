# ARA 1015 — Monitor de Clima Urbano

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

> Sigue islas de calor, humedad, viento y alertas por barrio.

## Qué hace

Sigue indicadores y alertas del clima urbano: índice de isla de calor por barrio según temperatura, humedad, viento y cobertura verde.

![print](assets/print.png)

## Ejemplo de la demo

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

## Gráfico generado por el propio código

![grafico](assets/grafico.svg)

```bash
./bin/ara1015 grafico assets/grafico.svg
```

## Cómo ejecutar

```bash
./bin/ara1015 serve   # http://127.0.0.1:10150
./bin/ara1015 --version
```

Idioma: TypeScript (standard library only, zero dependencies). The web interface is complete in English, Portuguese and Spanish, with a visible EN/PT/ES selector, saved preference (localStorage) and English by default.

## API

- `GET /api/health` → `{"ok":true,"agente":"ara1015","porta":10150}`
- `GET /api/demo`
- `POST /api/clima` (see `exemplo/clima.json`)

## Pruebas

```bash
make check
```

Tests cover the core logic, the deterministic chart, the three interface languages (same i18n keys in EN/PT/ES, selector, saved preference) and the three linked READMEs.

## Privacidad

Local y privado: el servidor escucha solo en `127.0.0.1`, usa solo la biblioteca estándar, sin red externa, CDN ni telemetría, y los datos de la demo son ficticios y fijos (fecha de referencia 2026-12-17).

## Límites honestos

Los datos de la demo son ficticios y fijos; no es un pronóstico del tiempo ni una alerta oficial de calor.

## Licencia

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
