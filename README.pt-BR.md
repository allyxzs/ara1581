<p align="center"><img src="assets/demo.gif" alt="ARA 1581 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1581 logo" width="120"></p>

# ARA 1581 — Telecom Complaint Builder

**Sinal fraco, carta forte — transforme medições em reclamação.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1581/actions/workflows/ci.yml/badge.svg)

> ⚖️ Informação geral e planejamento apenas — não é aconselhamento jurídico. As regras variam por local e mudam com o tempo; verifique junto a órgãos oficiais e procure um advogado qualificado ou a defensoria pública para o seu caso.

## O que faz

Transforma velocidade contratada vs medida, horas sem serviço e a fatura mensal em uma reclamação de telecom estruturada: proporção de velocidade, estimativa transparente de crédito proporcional, minuta de carta pronta para enviar e lista de escalação.

- Interface trilíngue EN (padrão) / PT / ES com preferência salva
- CLI + API JSON local, demonstração determinística offline, gráfico SVG do próprio código
- Só biblioteca padrão, zero dependências, escuta só em 127.0.0.1

## Interface

![ARA 1581](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Como rodar

TypeScript, standard library only.

```bash
./bin/ara1581 demo
./bin/ara1581 build exemplo/complaint.json
./bin/ara1581 grafico > assets/grafico.svg
./bin/ara1581 serve   # http://127.0.0.1:15810
make check
```

## Demonstração determinística (dados fictícios, data de referência 2026-12-18)

```text
ARA 1581 — Telecom Complaint Builder (demo, 2026-12-18)
Fibra Fictícia: measured 96 of 300 Mbps (32%) · outage 18h
estimated proportional credit 43.77 on a 119.90 bill
```

## Entrada de exemplo

[`exemplo/complaint.json`](exemplo/complaint.json) — fictional, fixed data, fully offline.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1581","porta":15810}` |
| GET | `/api/demo` | deterministic demo summary |
| POST | `/api/build` | main analysis (JSON body like the example) |

## Testes

```bash
make check
```

## Privacidade

Tudo roda na sua máquina. Sem rede externa, sem CDN, sem telemetria, sem conta. Sua entrada nunca sai de 127.0.0.1.

## Limites honestos

Estimativas e listas são ajudas de planejamento baseadas só nos números que você digita; não leem contratos, recibos ou registros oficiais e não podem confirmar o que uma empresa, tribunal ou órgão decidirá. Informação geral e planejamento apenas — não é aconselhamento jurídico. As regras variam por local e mudam com o tempo; verifique junto a órgãos oficiais e procure um advogado qualificado ou a defensoria pública para o seu caso.

MIT — Copyright (c) 2026 allyxzs
