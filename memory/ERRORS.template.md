# ERRORS — registro de erros e correções

<!--
  Este é o SEU log de troubleshooting. Ele começa vazio e cresce com as suas sessões:
  cada erro resolvido vira uma entrada, e o Claude consulta este arquivo antes de agir.

  Não edite à mão se não quiser: use o script.
    Buscar:     node scripts/log-error.mjs --search "ENOENT"
    Registrar:  node scripts/log-error.mjs --title "..." --symptom "..." --cause "..." --fix "..." --prevent "..." --tags remotion,windows --minutes 10
    Reocorreu:  node scripts/log-error.mjs --hit E-001
    Promover:   node scripts/log-error.mjs --promote E-001   (quando virou item de checklist numa skill)

  Formato de cada entrada (gerado automaticamente pelo script):

  ### E-001 Título curto
  - **Data:** AAAA-MM-DD · **Última vez:** AAAA-MM-DD · **Ocorrências:** 1 · **Status:** ativo|promovido
  - **Tags:** a,b · **Tempo perdido:** N min
  - **Sintoma:** mensagem/efeito exato · **Causa:** raiz · **Correção:** ação reproduzível · **Prevenção:** regra curta

  Nunca registre segredos, tokens, URLs assinadas ou dados pessoais.
-->
