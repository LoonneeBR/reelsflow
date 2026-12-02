---
name: reelsflow-variants-export
description: Gera variações de gancho para teste A/B, outros formatos (1:1, 4:5, 16:9), legendas SRT e o pacote de texto do anúncio (título, descrição, CTA, hashtags). Use depois do vídeo principal aprovado.
---

# Variações e exportação

## Teste A/B de gancho (maior alavanca de resultado)
- Crie 2–3 versões **só trocando os 3 primeiros segundos** (texto em tela + frase falada), mantendo o resto.
- Tipos: pergunta (“E se você perdesse essa onda?”), número (“47 s para entender IA”), provocação (original), prova (“Já usam IA para…”).
- Implementação: cópia de `script.json` por variante (`script.A.json`, `script.B.json`) e `COMP`/entrada que escolhe qual importar; renderize cada uma em `entrega/`.
- Nomeie arquivos com a hipótese: `ad_gancho-pergunta.mp4`.

## Outros formatos
- **1:1 (1080×1080)** e **4:5 (1080×1350)**: crie `<Composition>` extra e reduza a faixa de visuais; mantenha legendas a ~80% da altura. 16:9 só para YouTube/site (reorganizar layout).
- Sempre refaça os stills; a zona segura muda por formato.

## SRT
Para cada `CHUNK`: `n`, `HH:MM:SS,mmm --> HH:MM:SS,mmm`, texto em caixa normal. Salve em `entrega/legenda.srt`.

## Texto do anúncio (entregar pronto para colar)
- Título (≤ 40 caracteres) · texto principal (2–3 linhas, 1ª linha = gancho) · descrição · CTA (“Saiba mais”/“Comprar agora”) · 5–8 hashtags.
- Linke para a página de venda coerente com a promessa do vídeo (mesmo preço, mesmo nome).
- Rodar `reelsflow-ad-compliance` no texto também.

## Orientação de tráfego (sem prometer resultado)
Comece com orçamento pequeno e público amplo; deixe o algoritmo aprender; compare variantes por **custo por compra** (e CTR/retenção de 3 s como diagnóstico). Nunca garanta vendas.
