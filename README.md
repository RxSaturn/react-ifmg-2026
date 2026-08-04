# react-ifmg-2026

Trilha de React com Vite do primeiro componente ao aplicativo com autenticação: 26 projetos em um repositório só.

[![CI](https://img.shields.io/github/actions/workflow/status/RxSaturn/react-ifmg-2026/ci.yml?branch=main&label=CI)](https://github.com/RxSaturn/react-ifmg-2026/actions/workflows/ci.yml)
[![Licença](https://img.shields.io/github/license/RxSaturn/react-ifmg-2026)](LICENSE)
[![Último commit](https://img.shields.io/github/last-commit/RxSaturn/react-ifmg-2026)](https://github.com/RxSaturn/react-ifmg-2026/commits/main)
[![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)](https://vite.dev/)

> [!NOTE]
> Este repositório reúne três repositórios anteriores. O histórico completo dos três
> foi preservado, com a autoria original de cada commit intacta.

## Sumário

- [O que é](#o-que-é)
- [De onde veio](#de-onde-veio)
- [Projeto relacionado](#projeto-relacionado)
- [Como rodar](#como-rodar)
- [Estrutura](#estrutura)
- [Trilha das aulas](#trilha-das-aulas)
- [Projeto final](#projeto-final)
- [Tarefa 05](#tarefa-05)
- [Stack](#stack)
- [Estado do lint](#estado-do-lint)
- [Licença](#licença)
- [Contato](#contato)

## O que é

Este repositório guarda o material e os exercícios de React do curso do IFMG, de janeiro
a março de 2026. São 24 projetos de aula, um projeto final com autenticação e uma tarefa
avaliativa. Cada projeto roda sozinho, com o próprio `package.json`.

Antes o conteúdo estava dividido em três repositórios separados. A divisão escondia a
progressão do curso. Reunido, o repositório mostra a trilha inteira em ordem: componentes,
props, estado, formulários, rotas, contexto e consumo de API.

## De onde veio

O crédito precisa ficar claro, então aqui está a origem de cada parte.

| Pasta | Origem imediata | Fonte original | Autoria do conteúdo |
|---|---|---|---|
| `aulas/` | `RxSaturn/Aulas_Jan-Mar`, excluído | não está pública | Mauro Henrique Silva |
| `projeto-final/` | `RxSaturn/Projeto-Aulas-Finais-Fork`, excluído | [maurohsilva/Projeto-Aulas-Finais-Fork](https://github.com/maurohsilva/Projeto-Aulas-Finais-Fork) | Mauro Henrique Silva |
| `tarefas/tarefa-05/` | `RxSaturn/REACT_TAREFA_05`, arquivado e privado | — | Henrique Augusto Fernandes |

Os forks que serviram de origem saíram do ar depois da consolidação. O upstream do
projeto final continua público no perfil do autor e está linkado acima. Este
repositório guarda o histórico completo dos três, com a autoria de cada commit
preservada.

O material de aula foi escrito pelo professor **Mauro Henrique Silva**. O direito autoral
continua dele. A redistribuição aqui segue a permissão que ele deixou no README original
do `Aulas_Jan-Mar`: "Fiquem a vontade para clonar ou fazer um fork deste repositório".

A tarefa 05, a consolidação dos três repositórios e as correções deste repositório são
trabalho de Henrique Augusto Fernandes.

## Projeto relacionado

[Trabalho-Final-React](https://github.com/RxSaturn/Trabalho-Final-React) é o trabalho
final de outra disciplina de React, feito em equipe de três. Ele aplica em um
aplicativo próprio os mesmos assuntos desta trilha: componentes, props, estado, rotas,
rota privada, Context API e consumo de API.

## Como rodar

Cada projeto é independente. Entre na pasta dele e instale as dependências.

Requisito: Node 22 ou mais novo.

Um projeto de aula qualquer:

```bash
cd aulas/Aula_06-01/projeto01
npm install
npm run dev
```

O projeto final precisa de variáveis de ambiente:

```bash
cd projeto-final
cp .env.example .env
npm install
npm run dev
```

O projeto de API da aula de 24-25/02 também precisa:

```bash
cd aulas/Aulas_24_25-02/projeto01
cp .env.example .env
npm install
npm run dev
```

Para gerar a versão de produção de qualquer projeto, use `npm run build`.

## Estrutura

```text
react-ifmg-2026/
├── .github/
│   ├── workflows/ci.yml       lint e build
│   └── dependabot.yml
├── aulas/                     24 projetos, 9 datas de aula
│   ├── Aula_06-01/            … até Aulas_24_25-02/
│   └── README.md              texto original do professor
├── projeto-final/             aplicativo com login, catálogo e cache
├── tarefas/
│   └── tarefa-05/             trabalho avaliativo
├── docs/
│   ├── pdf/                   material de apoio
│   └── links/                 referências externas
├── LICENSE
└── README.md
```

A trilha do curso, na ordem em que foi dada:

```mermaid
graph LR
    A["06/01<br/>componentes"] --> B["07/01<br/>props"]
    B --> C["13-14/01<br/>CSS Modules"]
    C --> D["20/01<br/>estado e eventos"]
    D --> E["27-28/01<br/>formulários"]
    E --> F["03-04/02<br/>React Router"]
    F --> G["07/02<br/>revisão"]
    G --> H["10-11/02<br/>Context API"]
    H --> I["24-25/02<br/>API e JWT"]
    I --> J["projeto final<br/>tudo junto"]
    J -.-> K["tarefa 05<br/>avaliação"]
```

## Trilha das aulas

| Data | Pasta | Tema | Projetos |
|---|---|---|---|
| 06/01 | `aulas/Aula_06-01` | Componentes e composição | 1 |
| 07/01 | `aulas/Aula_07-01` | Props e passagem de dados | 1 |
| 13-14/01 | `aulas/Aula_13_14-01` | CSS Modules e cards | 6 |
| 20/01 | `aulas/Aula_20-01` | Estado com `useState` e eventos | 6 |
| 27-28/01 | `aulas/Aula_27_28-01` | Formulários com react-hook-form | 1 |
| 03-04/02 | `aulas/Aulas_03-04-02` | Rotas com React Router | 5 |
| 07/02 | `aulas/Aulas_07-02B` | Revisão de componentes e props | 1 |
| 10-11/02 | `aulas/Aulas_10_11-02` | Context API e rota privada | 2 |
| 24-25/02 | `aulas/Aulas_24_25-02` | Consumo de API e autenticação JWT | 1 |

O estado aparece pela primeira vez em 20/01. O efeito colateral com `useEffect` aparece
em 27-28/01. As aulas anteriores tratam só de componentes, props e estilo.

## Projeto final

Aplicativo de catálogo com login. Ele separa as responsabilidades em camadas.

| Camada | Arquivos |
|---|---|
| Autenticação e estado | `contexts/AuthContext.jsx`, `services/auth/AuthService.js` |
| Roteamento e proteção | `routers/router.jsx`, `components/ProtectedRoute.jsx` |
| Comunicação com API | `services/auth/ApiAuth.js`, `services/store/ApiFakeStore.js` |
| Páginas | `pages/Login.jsx`, `pages/ListProducts.jsx`, `pages/ProductDetail.jsx` |

O cache e os estados de carregamento usam `@tanstack/react-query`. Os formulários usam
`react-hook-form`. As chamadas HTTP usam `axios`.

> [!NOTE]
> As telas deste projeto pedem uma conta no backend de autenticação, então não há
> captura aqui. O login responde, mas exige credencial válida. Para ver um aplicativo
> React completo desta mesma trilha, com telas registradas, veja
> [Trabalho-Final-React](https://github.com/RxSaturn/Trabalho-Final-React).

## Tarefa 05

Painel de gestão de atividades. Exercício avaliativo de fundamentos de React.

- Lista de tarefas com título, categoria, prioridade e status
- Renderização condicional: prioridade alta ganha borda de alerta via CSS Modules
- Etiqueta "Urgente" só em tarefa de prioridade alta ainda não concluída
- Arrow function passada por props para exibir o detalhe da tarefa

![Painel de gestão de atividades](https://github.com/user-attachments/assets/b6661bb3-598b-424b-855a-35d1bb34c632)

O enunciado completo está em [`tarefas/tarefa-05/Descrição_Trabalho.md`](tarefas/tarefa-05/Descrição_Trabalho.md).

## Stack

| Ferramenta | Versão | Uso |
|---|---|---|
| React | 19.2 | biblioteca de interface |
| Vite | 7.2 e 7.3 | servidor de desenvolvimento e build |
| ESLint | 9 | análise estática, configuração flat |
| React Router | 7 | rotas, a partir de 03-04/02 |
| axios | 1.13 | cliente HTTP, a partir de 24-25/02 |
| TanStack Query | 5.90 | cache de dados, no projeto final |
| react-hook-form | 7.71 | formulários |

## Estado do lint

O CI roda o lint da tarefa 05. Ele também roda o build do projeto final e da tarefa 05,
em Node 22 e Node 24.

Os 24 projetos de aula ficam fora do CI de propósito. Eles registram o material como foi
dado em sala. Uma instalação completa passaria de vinte minutos por execução.

Três projetos ainda acusam erro de lint. A tabela mostra qual e por quê.

| Projeto | Erros | Motivo de continuarem |
|---|---|---|
| `projeto-final` | 1 | `react-refresh/only-export-components` afeta só o Fast Refresh em desenvolvimento |
| `aulas/Aulas_24_25-02/projeto01` | 3 | mesma regra, em três arquivos |
| `aulas/Aulas_10_11-02/projeto02` | 2 | mesma regra, mais `react-hooks/set-state-in-effect` |

Nenhum desses erros muda o comportamento em execução. Corrigi-los exigiria reescrever a
estrutura de arquivos ensinada em aula. O material fica como foi dado.

Os quatro erros de `no-unused-vars` que existiam eram defeito de verdade: o bloco `catch`
capturava a exceção e a descartava. Esses foram corrigidos.

> [!WARNING]
> Não existe nenhum teste automatizado neste repositório. Nenhum dos três repositórios de
> origem tinha teste. O CI verifica lint e build, não comportamento.

## Licença

[MIT](LICENSE), copyright 2026 Henrique Augusto Fernandes.

A licença cobre o trabalho próprio. O material de aula em `aulas/` e `projeto-final/`
pertence a Mauro Henrique Silva. Veja [De onde veio](#de-onde-veio).

## Contato

Henrique Augusto Fernandes — [@RxSaturn](https://github.com/RxSaturn)
