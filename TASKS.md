# TASKS — consolidação dos três repositórios

Categoria: **Educational / Study**. Destino: `RxSaturn/react-ifmg-2026`, público.
Branch de trabalho: `refactor/consolidacao`.
Autoria dos commits novos: `Henrique Augusto Fernandes <0050718@academico.ifmg.edu.br>`.

## Origens

Números corrigidos na Fase 4. O clone de `Aulas_Jan-Mar` era raso, então a contagem
inicial de 50 commits era o corte da profundidade, não o total.

| Repositório | Commits | Arquivos | Autor do histórico |
|---|---|---|---|
| `Aulas_Jan-Mar` | **53** | 438 | Mauro Henrique Silva |
| `Projeto-Aulas-Finais-Fork` | 42 | 31 | Mauro Henrique Silva |
| `REACT_TAREFA_05` | 7 | 20 | Henrique Augusto Fernandes |
| **Total** | **102** | 489 | |

## Fase 3 — Subtrair

- [x] Remover 23 READMEs boilerplate em `Aulas_Jan-Mar` (md5 `3f01850e`)
- [x] Remover 1 README boilerplate em `REACT_TAREFA_05` (mesmo md5)
- [x] Preservar `Aulas_03-04-02/projeto01/README.md` (anotações de React Router)
- [x] Renomear o PDF e tirar o ` (2)` de download duplicado
- [x] Converter `URL/React` em `docs/links/react-dev.md`
- [x] Escrever `.gitignore` na raiz, testado com arquivos falsos
- [x] `.env` virou `.env.example`, com a regra `.env` no `.gitignore` do projeto

`Projeto-Aulas-Finais-Fork` não tinha lixo. Total removido: 24 arquivos.

## Fase 4 — Estrutura

- [x] `git init`, branch `refactor/consolidacao`
- [x] Importar `Aulas_Jan-Mar` → `aulas/` + `docs/`
- [x] Importar `Projeto-Aulas-Finais-Fork` → `projeto-final/`
- [x] Importar `REACT_TAREFA_05` → `tarefas/tarefa-05/`
- [x] Verificado: 465 arquivos, blame atravessa o rename, autoria original intacta

## Fase 5 — Código

- [x] `npm ci` e `npm run lint` em 5 projetos
- [x] `npm run build` nos mesmos 5: todos compilam
- [x] Corrigidos 4 defeitos de `catch` que descartava a exceção
- [x] **Nenhum teste existe.** Não foi inventado nenhum

Erros de lint que continuam de propósito: 5 de `react-refresh/only-export-components` e
1 de `react-hooks/set-state-in-effect`. Corrigi-los exigiria reescrever a estrutura de
arquivos ensinada em aula.

## Fase 6 — Higiene

- [x] `LICENSE` MIT, copyright Henrique Augusto Fernandes
- [x] Nota de proveniência creditando Mauro Henrique Silva, no README
- [x] Pulados CONTRIBUTING, CODE_OF_CONDUCT, SECURITY, CHANGELOG e templates

## Fase 7 — Automação

- [x] `.github/workflows/ci.yml`, `permissions: contents: read`
- [x] `actions/checkout@v5` e `actions/setup-node@v6`
- [x] `.github/dependabot.yml` para `github-actions` e os 2 projetos ativos
- [x] YAML validado com `yaml.safe_load`
- [ ] **Não executado.** O workflow só roda no GitHub. Acompanhe a primeira execução

## Fase 8 — README

- [x] Título, badges com URL real, sumário
- [x] Proveniência, como rodar, estrutura, diagrama Mermaid
- [x] Tabela das 9 datas de aula, stack, estado real do lint
- [x] Links internos e âncoras conferidos, todos resolvem
- [x] Prosa passada no lint STE

## Fase 9 — Entrega

- [x] Artefatos locais limpos (413 MB para 14 MB)
- [x] Criar `RxSaturn/react-ifmg-2026` público — **criado por você**, a credencial da
      sessão recebeu 403 na criação de repositório
- [x] Push de `main` e `refactor/consolidacao`, os dois em `8c02453`
- [x] Branches `claude/*`: nunca chegaram a existir nos remotes, só como refs locais.
      Removidas do clone
- [x] Bundle de garantia gerado e verificado, 2,4 MB
- [ ] Arquivar os três repositórios de origem (passo manual, sem ferramenta disponível)

### Como arquivar cada repositório de origem

Settings → role até o fim → Danger Zone → Archive this repository.

- https://github.com/RxSaturn/Aulas_Jan-Mar/settings
- https://github.com/RxSaturn/Projeto-Aulas-Finais-Fork/settings
- https://github.com/RxSaturn/REACT_TAREFA_05/settings

O arquivamento é reversível pelo mesmo caminho.

## Imagens a produzir

| Caminho | Briefing |
|---|---|
| `docs/img/projeto-final.gif` | Gravação de 10s, do login até a lista de produtos carregar |
| `docs/img/projeto-final-detalhe.png` | Captura da tela de detalhe de um produto |
