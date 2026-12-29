# Design

## Context

Motivação em [proposal.md](proposal.md). O que condiciona a solução:

- A pasta já tem `README.md` e `.gitignore`. Uma simulação de `ng new --directory .` com o Angular CLI 22.3.2 parou por conflito com o `README.md`.
- O HTML tem um único endereço, só o tema escuro e cores em variáveis CSS.
- Um protótipo descartável com Angular 22 e PO-UI 22.5.0 mostrou que:
  - botão, campo e modal funcionam sem `zone.js` em execução, embora ele seja instalado como dependência;
  - as cores do cockpit se aplicam pelo `PoThemeService`, mas etiqueta, fonte e formato dos campos pedem mais tokens;
  - `[(ngModel)]` no `po-select` não compila;
  - o carregamento inicial foi de 2,94 MB, ou 578 kB transferidos.

## Goals / Non-Goals

**Goals:**
- Ter um projeto que compila, testa e abre, sem código de exemplo.
- Fazer as regras de qualidade valerem por ferramenta, e não só por instrução.
- Ter uma única fonte para as cores, usada pelo PO-UI e pelos componentes próprios.

**Non-Goals:**
- Escolher a estrutura de pastas das áreas ou o formato dos dados do 737.
- Definir a técnica de formulários. Fica para a primeira área que tiver um.

## Decisions

### Gerar em pasta temporária e copiar
O projeto é gerado fora do repositório, e os arquivos são copiados para a raiz, exceto `README.md` e `.gitignore`. O `.gitignore` atual recebe as linhas que faltam.
- *Alternativa: `--force`.* Sobrescreveria o README.

### Opções do projeto

| Opção | Escolha | Motivo |
|---|---|---|
| Nome | `checklist-pmdg` | Nome da pasta atual |
| Estilo | CSS | Os tokens do PO-UI são variáveis CSS |
| Rotas | Não | O HTML tem um único endereço |
| SSR | Não | Não há servidor (DÚVIDA-004) |
| Testes de unidade | Vitest | Padrão do Angular CLI |
| Configuração de IA | Nenhuma | O projeto já tem a sua |

### PO-UI como design system
Cada elemento de tela segue esta ordem (DÚVIDA-018):

1. Componente do PO-UI.
2. Componente do PO-UI ajustado por tokens.
3. Componente próprio, ou de outra fonte, com os mesmos tokens. Só para o que é animado, lúdico ou não existe no PO-UI, como perfil de voo, bússola e nuvens.

- *Alternativa: PO-UI em tudo.* Forçaria componentes prontos a fazer o que não foram feitos para fazer.
- *Alternativa: só componentes próprios.* Mais leve, mas sem padrão pronto para o projeto crescer.

A documentação de componentes, tokens e tema vem do MCP `po-ui`, e não da memória do agente. Se ela divergir da versão instalada, vale a versão instalada, e a divergência é informada.

As versões do PO-UI são fixas, sem atualização automática, para que uma mudança visual nunca entre sem revisão. O `zone.js` não é carregado na aplicação.

### Tema cockpit
Um arquivo de tema converte as cores do HTML para o formato do `PoThemeService`, que as aplica ao iniciar:

| Cor no HTML | Uso |
|---|---|
| `--bg`, `--panel`, `--line` | Fundo, painéis e bordas |
| `--ink`, `--dim` | Texto principal e secundário |
| `--val` | Ação padrão e valores |
| `--ok`, `--amb`, `--red` | Feito, atenção, limite ou erro |
| `--act` | Trecho ou fase ativa |

As cores sem equivalente no PO-UI, como a magenta, entram como tokens próprios no mesmo tema. Componentes usam os tokens, nunca o valor da cor. A fonte continua sendo a B612, carregada como no HTML.

O tema claro usa tons mais escuros das mesmas cores (DÚVIDA-020):

| Significado | Escuro | Claro | Menor contraste no claro |
|---|---|---|---|
| Fundo e painel | `#14191c`, `#1d2428` | `#eef2f4`, `#ffffff` | |
| Pendente e texto principal | `#f3f6f6` | `#14191c` | 15,7 |
| Texto secundário | `#a9b5ba` | `#4a5960` | 6,5 |
| Feito | `#5fdc7c` | `#0f6b2f` | 5,9 |
| Valor e ação | `#6fdcf2` | `#00607a` | 6,3 |
| Ativo | `#ff6be0` | `#a3128a` | 6,2 |
| Atenção | `#ffc247` | `#7d4e00` | 6,3 |
| Limite ou erro | `#ff8078` | `#b3261e` | 5,8 |

O mínimo WCAG AA para texto é 4,5, e as duas versões passam. A troca é um botão do PO-UI no cabeçalho. A escolha é guardada no navegador, de preferência pelo próprio `PoThemeService`, e é uma preferência: "Novo voo" não a apaga.
- *Alternativa: sobrescrever as variáveis em um arquivo CSS.* O guia do PO-UI reserva isso para casos extremos.

### Página mínima com textos do HTML
Título, subtítulo e aviso copiados do HTML. O ícone padrão do Angular é removido, porque o HTML não tem ícone.
- *Alternativa: portar o cabeçalho completo.* Traria botões sem função, contra a spec `pagina`.

### Verificações automáticas
- **ESLint** com as regras recomendadas do angular-eslint, incluindo acessibilidade nos templates, e proibição de `any`.
- **Testes unitários** para a lógica e as regras de domínio, sem percentual mínimo (DÚVIDA-011).
- **Valores esperados** vêm do HTML e das regras de domínio. Cada teste de regra cita o código dela, como `SB-03`.

### Limite de tamanho
Aviso em 3,5 MB e erro em 4 MB no carregamento inicial, com base no protótipo. O valor é revisto depois das primeiras áreas portadas.

### Dados do 737
Nenhum dado do 737 entra nesta mudança. A separação entre dados e lógica (DÚVIDA-006) começa na primeira área portada.

## Risks / Trade-offs

- **Sem cobertura mínima, uma regra pode ficar sem teste** → cada área portada lista as regras do domain carrier que têm teste e as que não têm.
- **Sem testes de tela na versão Angular, um erro no fluxo completo pode passar** → conferência manual ao lado do HTML em cada área, até o Playwright entrar.
- **Parte do PO-UI usa NgModules e formulários no modelo antigo** → importar só os módulos usados e testar a integração com Signal Forms na primeira área com formulário. Se não funcionar, registrar como dúvida.
- **O valor guardado do tema pode estar corrompido** → abrir no tema escuro.
- **Componentes do PO-UI podem combinar cores não previstas na tabela** → rodar a checagem AXE e registrar falhas como débito técnico (DÚVIDA-007).
- **Peso maior no carregamento** → limite de tamanho avisa se crescer além do esperado.

## Migration Plan

Não há publicação. O HTML continua sendo a versão em uso. Para voltar atrás, basta reverter o commit, já que nenhum arquivo existente é removido.
