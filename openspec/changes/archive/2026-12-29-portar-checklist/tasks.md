# Tasks

Nenhuma tarefa está bloqueada por dúvida aberta. "Paridade" é o teste que passa a mesma entrada pela função do HTML e pela do Angular.

## 1. Dados do 737 e prova de paridade

- [x] 1.1 Criar o apoio de teste que executa as funções do `737-800.html`. Verificar: um teste obtém dele o total de 245 itens.
- [x] 1.2 Gerar os dados do 737 em `src/app/aircraft/` a partir do HTML. Verificar: paridade de fases, itens, campos, limites, flaps, perfil, pronúncia e textos do prompt.

## 2. Estado do voo

- [x] 2.1 Criar o estado, a gravação e a leitura. Verificar: testes de ES-01 a ES-05, incluindo valor ilegível e armazenamento bloqueado.
- [x] 2.2 Criar o desfazer. Verificar: testes de ES-06 a ES-09, incluindo o limite de 200.

## 3. Checklist

- [x] 3.1 Portar as regras de marcação, navegação, pendências, novo voo e arremetida. Verificar: testes de CK-01 a CK-13 e paridade em uma sequência longa de ações.
- [x] 3.2 Portar busca, tempos e valores do voo nos itens. Verificar: testes de CK-14 a CK-21 e paridade.
- [x] 3.3 Montar cabeçalho, lista, menu de fases, busca, rodapé e créditos. Verificar: testes de tela dos textos e das ações.
- [x] 3.4 Portar perfil de voo, atalhos e voz. Verificar: testes de IF-03 e IF-07 a IF-16.

## 4. Dados do voo e limites

- [x] 4.1 Portar pesos, unidade, rota, avisos e vento no pouso. Verificar: testes de DV-01 a DV-20 e paridade.
- [x] 4.2 Montar as janelas Dados do voo e Limites. Verificar: testes de digitação, troca de unidade, pontas da rota e contagem de avisos.

## 5. SimBrief

- [x] 5.1 Portar a leitura do plano e as regras de importação. Verificar: testes de SB-05 a SB-14 e paridade com o plano fictício e variações.
- [x] 5.2 Montar a consulta e a confirmação. Verificar: testes de SB-01 a SB-04 e SB-15 a SB-20.

## 6. Meteorologia

- [x] 6.1 Portar a leitura de METAR e TAF e os cálculos de vento. Verificar: testes de MT-06 a MT-15 e paridade em uma coleção de METAR e TAF.
- [x] 6.2 Montar a consulta, a janela, a bússola e as nuvens. Verificar: testes de MT-01 a MT-05 e MT-16 a MT-24.

## 7. Ajuda

- [x] 7.1 Portar o prompt e a janela de ajuda. Verificar: paridade do prompt nos 256 itens e testes de AJ-01 a AJ-09.

## 8. Verificação final

- [x] 8.1 Fazer as mesmas ações nas duas versões, no navegador. Verificar: os sete roteiros de `testes/interface.test.js` dão o mesmo resultado na versão Angular.
- [x] 8.2 Conferir largura, teclado, janelas e movimento reduzido. Verificar: 320, 390, 768 e 1024 px sem rolagem horizontal, em todas as fases e janelas.
- [x] 8.3 Rodar o AXE nos dois temas, na página e nas quatro janelas. Verificar: sem falhas, ou falhas registradas como débito técnico (DÚVIDA-007).
- [x] 8.4 Atualizar `README.md`, `CLAUDE.md` e os domain carriers no que mudou de situação. Verificar: nenhum dos dois diz que a versão Angular não existe ou não faz nada.
- [x] 8.5 Rodar compilação, lint, testes unitários e testes do HTML. Verificar: todos passam, `737-800.html` e `testes/` sem alterações, e tamanho informado.

## Workflow follow-up

- Uma pessoa valida a versão Angular ao lado do HTML e ouve a leitura em voz alta.
- Arquivar esta mudança depois da revisão.
- Renomear o `737-800.html` para `pagina-inicial.html` (DÚVIDA-009).
- Decidir as dúvidas adiadas 012, 013, 014 e 015.
