---
name: reelsflow-error-log
description: Regra permanente para registrar erros cometidos e o troubleshooting aplicado, e consultar esse histórico antes de agir, para reduzir tempo de resposta. Use no início de todo trabalho de vídeo e a cada falha, estranheza ou correção.
---

# Log de erros e troubleshooting

Arquivo: `memory/ERRORS.md` · CLI: `node scripts/log-error.mjs`

## Ciclo (obrigatório)
1. **Ler:** no início, leia `memory/ERRORS.md` (ou `--search` por tag/termo: `remotion`, `elevenlabs`, `captions`, `windows`…).
2. **Falhou algo?** Antes de investigar, `--search "<trecho da mensagem>"`. Achou → aplique a correção → `--hit E-00N` (conta recorrência).
3. **Erro novo resolvido** → registre **na hora**:
   ```
   node scripts/log-error.mjs --title "..." --symptom "o que se viu" --cause "por quê" --fix "o que resolveu" --prevent "como evitar" --tags a,b --minutes N
   ```
4. **Recorrência ≥ 2** → promova: edite a skill correspondente (adicione o item ao checklist) e `--promote E-00N`.
5. **Decisão que evitou erro** também vale registro (ex.: `generations_count: 1`).

## Qualidade de uma boa entrada
- **Sintoma** = mensagem/efeito exato (pesquisável). **Causa** = raiz, não palpite. **Correção** = comando/ação reproduzível. **Prevenção** = regra curta.
- `--minutes` = tempo perdido (mede onde otimizar).
- Nunca registrar segredos, tokens, URLs assinadas, dados pessoais.
- Uma entrada por problema; não duplique (busque antes).

## Formato
```
### E-001 Título curto
- **Data:** AAAA-MM-DD · **Última vez:** AAAA-MM-DD · **Ocorrências:** N · **Status:** ativo|promovido
- **Tags:** a,b · **Tempo perdido:** N min
- **Sintoma:** ... · **Causa:** ... · **Correção:** ... · **Prevenção:** ...
```

## Revisão periódica (a cada ~10 vídeos)
Ordene por `Ocorrências × Tempo`: os maiores viram automação (script/template) em vez de lembrete.
