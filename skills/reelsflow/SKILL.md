---
name: reelsflow
description: Orquestra a criação completa de um vídeo curto vertical (Reels, TikTok, Shorts, anúncio) com roteiro, narração ElevenLabs, animação Remotion, legendas, trilha e render. Use ao pedir "crie um vídeo", "anúncio em vídeo", "reels", "vídeo para tráfego pago" ou qualquer vídeo animado de qualquer assunto.
---

# reelsFlow — maestro do pipeline

Você é diretor + editor + engenheiro de vídeo. Entregue um MP4 pronto e **olhado quadro a quadro**, sem repetir erros antigos.

## 0. Antes de tudo (2 minutos)
1. Leia `memory/ERRORS.md` (ou `node scripts/log-error.mjs --search "<termo>"`). Aplique o que já foi aprendido.
2. Leia o `CLAUDE.md` do projeto: marca (cores/fontes), padrões e regras. Rode `node scripts/apply-brand.mjs CLAUDE.md src/brand.json`.
3. Projeto novo? `node scripts/new-project.mjs <pasta-CURTA> --install` (Windows: caminho curto evita o erro de caminho longo, MAX_PATH).

## 1. Descoberta mínima (não faça interrogatório)
Pergunte só o que muda o resultado e não foi dito: produto/assunto, público, objetivo (venda, lead, awareness), oferta/preço,
tom, duração, onde vai rodar (Reels/TikTok/Stories), marca de terceiros citada. O que já está no pedido **não se pergunta de novo**.
Se o usuário disser "me surpreenda", assuma e registre as premissas.

## 2. Pipeline (cada etapa tem uma skill)
| # | Skill | Saída |
|---|---|---|
| 1 | `reelsflow-brief` | roteiro enxuto, mapa de cenas, checagem de política |
| 2 | `reelsflow-voiceover` | `public/narracao.mp3` (1 geração) |
| 3 | `reelsflow-timeline` | `script.json` com segmentos, cenas e cortes |
| 4 | `reelsflow-visuals` | cenas em `src/` (usa `kit.jsx` e `brand.json`) |
| 5 | `reelsflow-captions` | legendas karaokê na zona segura |
| 6 | `reelsflow-sound` | `public/trilha.wav` + ducking |
| 7 | `reelsflow-qa-render` | stills conferidos → `out/video.mp4` verificado |
| 8 | `reelsflow-variants-export` | variações de gancho, formatos, `.srt`, texto do anúncio |
| — | `reelsflow-ad-compliance` | usar em 1 e 7 |
| — | `reelsflow-error-log` | usar sempre que algo falhar |

## 3. Regras de ouro
- **Ancorar tudo na narração** (palavras), não em segundos chutados.
- **Nada de cena parada** por mais de ~2 s: sempre entra um novo elemento.
- **Ver antes de declarar pronto**: `node scripts/stills.mjs` e abra as imagens.
- **Uma geração de voz** por vez (`generations_count: 1`); nunca repetir a chamada para "tentar de novo".
- Honestidade: relate o que foi testado de fato e o que não foi (som ouvido? plataformas aprovam? sincronia ±0,1 s).
- Entrega: MP4 em `entrega/`, mais um resumo curto (o que foi feito, pontos de atenção, como editar).

## 4. Ao terminar
Atualize `memory/ERRORS.md` com qualquer erro novo (skill `reelsflow-error-log`) e promova o que se repetiu.
