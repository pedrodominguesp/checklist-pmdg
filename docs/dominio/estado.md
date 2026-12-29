# Estado: domain carrier

## Regras

| Código | Regra | Teste |
|---|---|---|
| ES-01 | Tudo fica no navegador, em `localStorage` (DÚVIDA-008). Não há conta nem servidor. | |
| ES-02 | São salvos: fase e item atuais, marcações com horário, dados do voo, dados do plano, unidade, alias, voz, dicas e o último item de ajuda com a dúvida digitada. | Em parte |
| ES-03 | Cada ação salva na hora. Recarregar ou fechar e abrir volta ao mesmo ponto. | Sim |
| ES-04 | Se o navegador não permitir salvar, o checklist continua funcionando, sem aviso. | |
| ES-05 | Dados salvos ilegíveis são ignorados, e o checklist abre vazio. | |

### Desfazer

| Código | Regra | Teste |
|---|---|---|
| ES-06 | Desfaz, uma por vez: marcar, desmarcar, limpar fase, novo voo, arremeter, refazer aproximação, importar plano e usar METAR. | Em parte |
| ES-07 | Não desfaz o que foi digitado em Dados do voo, nem troca de unidade, voz ou dicas. | |
| ES-08 | Guarda até 200 ações, só enquanto a página está aberta. Recarregar apaga esse histórico. | |
| ES-09 | Desfazer uma ação que mexeu em Dados do voo restaura todos os campos daquele momento, inclusive os editados depois dela. | |

## Decidido para a versão Angular

- Não é preciso ler os dados já salvos pela versão HTML (DÚVIDA-005). A leitura da chave antiga de preferências, que existe no HTML, também não é migrada.

## Não inventar

- Sincronização entre abas, exportação ou cópia de segurança.
- Prazo para os dados expirarem.
- Migração automática se o formato salvo mudar.
