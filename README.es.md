<p align="center"><img src="assets/demo.gif" alt="ARA 1581 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1581 logo" width="120"></p>

# ARA 1581 — Telecom Complaint Builder

**Señal débil, carta fuerte — convierte mediciones en un reclamo.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1581/actions/workflows/ci.yml/badge.svg)

> ⚖️ Solo información general y planificación — no es asesoramiento legal. Las reglas varían según el lugar y cambian con el tiempo; verifica con organismos oficiales y busca un abogado calificado o la defensoría pública para tu caso.

## Qué hace

Convierte la velocidad contratada vs medida, las horas sin servicio y la factura mensual en un reclamo de telecom estructurado: proporción de velocidad, estimación transparente de crédito proporcional, borrador de carta listo para enviar y lista de escalación.

- Interfaz trilingüe EN (predeterminado) / PT / ES con preferencia guardada
- CLI + API JSON local, demostración determinista sin conexión, gráfico SVG del propio código
- Solo biblioteca estándar, cero dependencias, escucha solo en 127.0.0.1

## Interfaz

![ARA 1581](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Cómo ejecutar

TypeScript, standard library only.

```bash
./bin/ara1581 demo
./bin/ara1581 build exemplo/complaint.json
./bin/ara1581 grafico > assets/grafico.svg
./bin/ara1581 serve   # http://127.0.0.1:15810
make check
```

## Demostración determinista (datos ficticios, fecha de referencia 2026-12-18)

```text
ARA 1581 — Telecom Complaint Builder (demo, 2026-12-18)
Fibra Fictícia: measured 96 of 300 Mbps (32%) · outage 18h
estimated proportional credit 43.77 on a 119.90 bill
```

## Entrada de ejemplo

[`exemplo/complaint.json`](exemplo/complaint.json) — fictional, fixed data, fully offline.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1581","porta":15810}` |
| GET | `/api/demo` | deterministic demo summary |
| POST | `/api/build` | main analysis (JSON body like the example) |

## Pruebas

```bash
make check
```

## Privacidad

Todo corre en tu máquina. Sin red externa, sin CDN, sin telemetría, sin cuenta. Tu entrada nunca sale de 127.0.0.1.

## Límites honestos

Las estimaciones y listas son ayudas de planificación basadas solo en los números que escribes; no leen contratos, recibos ni registros oficiales y no pueden confirmar lo que decidirá una empresa, un tribunal o un organismo. Solo información general y planificación — no es asesoramiento legal. Las reglas varían según el lugar y cambian con el tiempo; verifica con organismos oficiales y busca un abogado calificado o la defensoría pública para tu caso.

MIT — Copyright (c) 2026 allyxzs
