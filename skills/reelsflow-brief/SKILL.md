---
name: reelsflow-brief
description: Transforma uma ideia ou roteiro bruto de vídeo curto em roteiro enxuto, com gancho, orçamento de palavras, mapa de cenas e checagem de risco. Use no início de qualquer vídeo de vendas, anúncio ou conteúdo.
---

# Brief e roteiro

## Orçamento de tempo
- Fala natural em pt-BR ≈ **2,5 palavras/s**. 40 s ≈ 100 palavras; 50 s ≈ 125. Contar antes de gerar a voz.
- Roteiro do usuário passou do alvo? **Enxugue** e diga o que cortou (ex.: o roteiro de 160 palavras virou 110).
- Pausas (“…”, parágrafos) valem ~0,3 s e viram ponto de corte visual.

## Estrutura que vende (adapte ao assunto)
1. **Gancho (0–3 s):** provocação, pergunta ou promessa. Texto em tela forte, já com movimento.
2. **Tensão/contexto (3–15 s):** por que agora, o que muda, o que o público perde.
3. **Virada (15–28 s):** a solução em linguagem simples, com prova visual (tela, número, demonstração).
4. **Produto (28–38 s):** nome, para quem é, o que contém (3 itens no máximo).
5. **Oferta + CTA (38–50 s):** preço, urgência **verdadeira**, ação clara (“toque no botão”).

## Entregáveis desta etapa
- Roteiro final com **dois textos por trecho**: `spoken` (pronúncia) e `display` (legenda).
  Ex.: spoken “Fotô Pró… quarenta e sete reais” × display “FotoPro… R$ 47”.
- **Mapa de cenas**: tabela cena → intervalo → visual → texto em tela → palavra-âncora.
- **Lista de riscos** (rodar `reelsflow-ad-compliance`).
- 2–3 **ganchos alternativos** para teste A/B (usados em `reelsflow-variants-export`).

## Checklist
- [ ] Palavras ≤ orçamento · [ ] cada cena tem um visual novo a cada ≤2 s · [ ] 1 CTA só · [ ] preço/numero falado por extenso
- [ ] nenhuma promessa de ganho garantido · [ ] marca de terceiros só como referência, com aviso legal
