# DevPath Web

Front-end da plataforma **DevPath**, um sistema de trilhas de aprendizado em programação. A aplicação Angular consome a **DevPath API** para autenticação, roadmap, progresso do aluno e painel de suporte, e integra a **GuiaTech API** para exibir informações e links de estudo sobre cada tecnologia.

> Back-end da aplicação: [EduardoDevIdea/devpath-api](https://github.com/EduardoDevIdea/devpath-api)

---

## Sumário

1. [Descrição do projeto](#1-descrição-do-projeto)
2. [Funcionalidades principais](#2-funcionalidades-principais)
3. [Tecnologias utilizadas](#3-tecnologias-utilizadas)
4. [Arquitetura do front-end](#4-arquitetura-do-front-end)
5. [Estrutura do repositório](#5-estrutura-do-repositório)
6. [Pré-requisitos](#6-pré-requisitos)
7. [Configuração](#7-configuração)
8. [Instruções de execução](#8-instruções-de-execução)
9. [Rotas e controle de acesso](#9-rotas-e-controle-de-acesso)
10. [Integração com a DevPath API](#10-integração-com-a-devpath-api)
11. [Integração com a GuiaTech API](#11-integração-com-a-guiatech-api)
12. [Credenciais de teste](#12-credenciais-de-teste)
13. [Fluxo de uso do sistema](#13-fluxo-de-uso-do-sistema)
14. [Build de produção](#14-build-de-produção)
15. [Solução de problemas](#15-solução-de-problemas)
16. [Projetos relacionados](#16-projetos-relacionados)

---

## 1. Descrição do projeto

O **DevPath** ajuda pessoas que estão começando na programação a descobrir o que estudar e em qual ordem. O conteúdo é organizado em **áreas** (Front-end, Back-end, Banco de Dados etc.), **níveis** dentro de cada área e **tecnologias** vinculadas a cada nível.

Este repositório contém a interface web da plataforma, responsável por:

- Apresentar a landing page e o roadmap interativo de trilhas.
- Permitir que o aluno marque as tecnologias já concluídas e salve seu progresso.
- Exibir o modal **Sobre** de cada tecnologia com sua descrição.
- Consultar a **GuiaTech API** e mostrar, em uma janela sobreposta, um resumo para iniciantes, o link da documentação oficial e até cinco cursos/recursos de estudo.
- Oferecer login e cadastro de usuário e login de suporte.
- Disponibilizar o painel administrativo de suporte para gerenciar suportes, áreas, níveis, tecnologias e vínculos.

### Contexto de uso

- **Visitante:** navega pela landing page e pelo roadmap; o progresso marcado fica apenas como rascunho local no navegador.
- **Aluno/usuário:** faz login, acompanha o roadmap e sincroniza o progresso na conta.
- **Suporte/admin:** acessa o painel restrito e mantém o conteúdo das trilhas e os usuários administrativos.
- **GuiaTech:** serviço externo consultado diretamente pelo navegador para complementar as informações de estudo.

---

## 2. Funcionalidades principais

### Landing page (`/`)

- Página inicial de apresentação da plataforma, com chamada para começar a usar o DevPath.
- Header com navegação para login de usuário e acesso ao suporte.

### Trilhas do aluno (`/home`)

- Cards do **Passo 1** com as áreas de conhecimento; ao clicar em uma área, o card expande e a página rola até a seção correspondente.
- Acordeões de áreas colapsados por padrão, com botão **Recolher todas**.
- Níveis de cada área com dica inline.
- Checkboxes compactos ao lado de cada tecnologia para marcar conclusão.
- Link **Sobre** em cada tecnologia, abrindo um modal com o nome, a trilha (`área • nível`) e a descrição vinda do roadmap.
- Botão **Salvar progresso** para usuários logados; visitantes têm o rascunho preservado localmente.
- Indicador de total de tecnologias concluídas.

### GuiaTech

- No modal **Sobre** da tecnologia, o botão **+ Informações e links para estudo** consulta a GuiaTech API.
- O resultado é exibido em uma janela sobreposta com:
  - título da tecnologia e categoria;
  - resumo para iniciantes;
  - link da documentação oficial;
  - lista de até cinco cursos/recursos, com plataforma, tipo, indicador **Gratuito/Pago** e descrição.
- Estado de carregamento enquanto a API responde.
- Em erro (validação, autenticação, não encontrado, limite de requisições, instabilidade, timeout ou falha de conexão), exibe mensagem amigável com as opções **Tentar novamente** e **Pesquisar na web**.
- Fechamento por botão **X**, clique fora da janela ou tecla `Esc`; ao fechar a sobreposta, o modal **Sobre** permanece aberto.

### Autenticação

- Login de usuário em `/login`, com opção de cadastro de novo usuário.
- Login de suporte em `/suporte/login`.
- Sessão armazenada em `localStorage` com verificação de expiração.
- Interceptor JWT que envia o token apenas nas requisições para a DevPath API.
- Redirecionamento automático de rotas protegidas quando o usuário não está autenticado ou não possui o perfil necessário.

### Painel de suporte (`/suporte`)

- Protegido por `roleGuard` para o perfil `suporte`.
- Abas **Suporte**, **Áreas** e **Tecnologias**.
- CRUD de suportes, áreas, níveis, tecnologias e vínculos `TecnologiaArea`.
- Confirmação antes de excluir e tratamento de erros da API (`400/401/403/404/409`).
- Notificações de feedback por meio de toasts.

---

## 3. Tecnologias utilizadas

| Camada | Tecnologia |
| --- | --- |
| Framework | Angular 22.3 (standalone, signals e change detection `OnPush`) |
| Linguagem | TypeScript 6.0 |
| Estilos | Tailwind CSS 3.4 via PostCSS |
| Ícones | Lucide (`lucide`) por meio do componente `<app-icon>` |
| Reatividade/HTTP | RxJS 7.8 e `HttpClient` com interceptors funcionais |
| Build/Dev server | Angular CLI 22.3 (`@angular/build:application` / `@angular/build:dev-server`) |
| Gerenciador de pacotes | npm 11 |
| API principal | DevPath API (ASP.NET Core 10 + MySQL) |
| API externa | GuiaTech API |

---

## 4. Arquitetura do front-end

A aplicação utiliza Angular standalone, com componentes carregados de forma lazy por rota. As responsabilidades estão organizadas em:

```text
Componentes (pages/)
      │
      ├── Serviços (core/services/)  ──►  HttpClient  ──►  DevPath API / GuiaTech API
      │
      ├── Guards (core/guards/)      ──►  proteção de rotas por autenticação/perfil
      │
      └── Interceptors/Models        ──►  JWT, sessão, erros e contratos de dados
```

- **`pages/`:** componentes de página (landing, home, logins e painel de suporte).
- **`core/services/`:** acesso HTTP e regras de apoio.
  - `AuthService`: login e cadastro de usuário/suporte.
  - `RoadmapService`: consulta do roadmap consolidado.
  - `ProgressoService`: leitura e gravação do progresso do aluno.
  - `SuporteAdminService`: CRUDs do painel administrativo.
  - `GuiaTechService`: consulta da GuiaTech API e conversão de erros em mensagens amigáveis.
  - `ToastService`: notificações globais.
- **`core/interceptors/auth.interceptor.ts`:** adiciona `Authorization: Bearer {token}` somente em requisições cuja URL começa com `environment.apiUrl`.
- **`core/auth-session.ts`:** leitura, escrita e validação de expiração da sessão em `localStorage` (chave `devpath_auth_session`).
- **`core/guards/`:** `roleGuard` (perfil exigido pela rota) e `authGuard` (rota autenticada).
- **`core/models/`:** contratos TypeScript da API DevPath e da GuiaTech.
- **`shared/`:** componentes reutilizáveis (ícone, toast) e utilitários de UI.

### Tratamento de erros

- Erros da DevPath API passam por `extractApiErrorMessage`, que lê `message`/`errors` do envelope da API e traduz falhas de conexão em mensagens amigáveis.
- Erros da GuiaTech são tratados em `extractGuiaTechErrorMessage`, cobrindo:
  - `400` / `INVALID_INPUT`;
  - `401`/`403` / `API_KEY_ERROR`;
  - `404` / `NOT_FOUND`;
  - `429` / `RATE_LIMITED`;
  - `500`/`502`/`503`/`504` / `MISSING_API_KEY` / `UPSTREAM_ERROR`;
  - timeout de 25 segundos e falha de conexão.
- Erros de validação do painel de suporte são exibidos em toasts e/ou mensagens inline.

---

## 5. Estrutura do repositório

```text
devpath-web/
├── public/                         # Arquivos estáticos servidos diretamente
├── src/
│   ├── app/
│   │   ├── core/
│   │   │   ├── guards/             # auth.guard.ts, role.guard.ts
│   │   │   ├── interceptors/       # auth.interceptor.ts
│   │   │   ├── models/             # api.models.ts, guia-tech.models.ts
│   │   │   ├── services/           # auth, roadmap, progresso, suporte-admin,
│   │   │   │                       # guia-tech e toast
│   │   │   ├── api-error.ts        # Extração de mensagens de erro da API
│   │   │   └── auth-session.ts     # Persistência e expiração da sessão
│   │   ├── pages/
│   │   │   ├── landing/            # Landing page
│   │   │   ├── home/               # Trilhas, progresso, modal Sobre e GuiaTech
│   │   │   ├── user-login/         # Login e cadastro de usuário
│   │   │   ├── support-login/      # Login de suporte
│   │   │   └── support-panel/      # Painel administrativo
│   │   ├── shared/
│   │   │   ├── icon/               # Componente de ícones Lucide
│   │   │   ├── toast-container/    # Container de notificações
│   │   │   └── area-ui.ts          # Utilitários de apresentação das áreas
│   │   ├── app.config.ts           # Providers globais (router, http, interceptor)
│   │   ├── app.routes.ts           # Rotas lazy-loaded e guards
│   │   └── app.ts                  # Componente raiz
│   ├── environments/
│   │   └── environment.ts          # URLs da DevPath API e da GuiaTech API
│   ├── main.ts                     # Bootstrap da aplicação
│   └── styles.css                  # Estilos globais e diretivas Tailwind
├── angular.json
├── package.json
├── .postcssrc.json
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

---

## 6. Pré-requisitos

- [Node.js 22+](https://nodejs.org/) e npm 11+
- Back-end **DevPath API** em execução (para login, roadmap, progresso e painel de suporte)
- Acesso à internet para a **GuiaTech API** (opcional; em caso de falha o front-end exibe erro amigável)

> O front-end depende da DevPath API para carregar o roadmap e autenticar. As instruções de banco de dados e migrations estão no README do back-end.

---

## 7. Configuração

As URLs dos serviços ficam em `src/environments/environment.ts`:

```ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:5096/api',
  // URL da GuiaTech API (consulta de informações e links de estudo por tecnologia)
  // Ex.: GET https://apiguiatech.ai.studio/api/tecnologia?nome=Python
  guiaTechApiUrl: 'https://apiguiatech.ai.studio/api/tecnologia',
};
```

- **`apiUrl`:** aponta para a DevPath API.
  - Perfil HTTP do back-end (`dotnet run --project DevPath.Api --launch-profile http`): `http://localhost:5096/api` (padrão).
  - Perfil HTTPS (`--launch-profile https`): `https://localhost:7010/api`.
- **`guiaTechApiUrl`:** endpoint de consulta da GuiaTech API. A aplicação acrescenta `?nome={tecnologia}` à requisição.
- **CORS:** o back-end libera apenas a origem `http://localhost:4200`. O front-end deve rodar nessa porta em desenvolvimento.
- **Interceptor JWT:** o token da DevPath é anexado somente em requisições para `apiUrl`; a API externa GuiaTech é chamada sem o token.
- Em produção, ajuste `apiUrl` para a URL pública do back-end e mantenha `guiaTechApiUrl` apontando para o endpoint publicado da GuiaTech.

---

## 8. Instruções de execução

### 8.1 Clonar e instalar dependências

```bash
git clone https://github.com/EduardoDevIdea/devpath-web.git
cd devpath-web
npm install
```

### 8.2 Subir o back-end

Em outro terminal, com o MySQL em execução e as migrations aplicadas (veja o README do `devpath-api`):

```bash
dotnet run --project DevPath.Api --launch-profile http
```

A API ficará disponível em `http://localhost:5096` e o Swagger em `http://localhost:5096/swagger`.

### 8.3 Subir o front-end

```bash
npm start
```

Acesse `http://localhost:4200`.

### 8.4 Outros scripts disponíveis

```bash
npm run build      # Build de produção em dist/devpath-web/browser
npm run watch      # Build contínuo em modo development
npm run ng -- ...  # Executar comandos da Angular CLI
```

---

## 9. Rotas e controle de acesso

| Rota | Descrição | Proteção |
| --- | --- | --- |
| `/` | Landing page de apresentação | Pública |
| `/home` | Trilhas (Passo 1 e Passo 2) — visitante ou usuário logado | Pública |
| `/login` | Login e cadastro de usuário | Pública |
| `/suporte/login` | Login de suporte | Pública |
| `/suporte` | Painel administrativo | `roleGuard` com role `suporte` |
| `**` | Redireciona para `/` | — |

Comportamento dos guards:

- **`roleGuard`:** sem sessão válida redireciona para `/login` (ou `/suporte/login` quando a rota exige `suporte`); usuário com perfil incorreto recebe um toast de aviso e é redirecionado para sua área (`/home` ou `/suporte`).
- **`authGuard`:** redireciona para `/login` quando não há usuário autenticado.
- A sessão é considerada inválida quando o token não existe ou quando `expiracao` já passou; nesse caso os dados são removidos do `localStorage`.

---

## 10. Integração com a DevPath API

Os serviços consomem o envelope padronizado da API:

```json
{
  "success": true,
  "message": "Operação realizada com sucesso.",
  "data": {},
  "errors": null
}
```

### Endpoints consumidos

| Serviço | Método | Endpoint | Uso |
| --- | --- | --- | --- |
| `AuthService` | POST | `/api/auth/login-usuario` | Login de usuário |
| `AuthService` | POST | `/api/auth/register-usuario` | Cadastro de usuário |
| `AuthService` | POST | `/api/auth/login-suporte` | Login de suporte |
| `RoadmapService` | GET | `/api/roadmap` | Áreas → níveis → tecnologias |
| `ProgressoService` | GET | `/api/progresso/me` | Progresso do usuário logado |
| `ProgressoService` | PUT | `/api/progresso/me` | Salvar `{ "tecnologiaIds": [...] }` |
| `SuporteAdminService` | GET/POST/PUT/DELETE | `/api/suportes` | CRUD de suportes |
| `SuporteAdminService` | GET/POST/PUT/DELETE | `/api/areas` | CRUD de áreas |
| `SuporteAdminService` | GET/POST/PUT/DELETE | `/api/areas/{areaId}/niveis` | CRUD de níveis |
| `SuporteAdminService` | GET/POST/PUT/DELETE | `/api/tecnologias` | CRUD de tecnologias |
| `SuporteAdminService` | GET/POST/PUT/DELETE | `/api/areas/{areaId}/tecnologias` e `/api/tecnologia-area/{id}` | CRUD de vínculos tecnologia–área |

### Sessão e autenticação

- O login retorna `token`, dados do usuário e `expiracao`.
- A sessão é salva em `localStorage` na chave `devpath_auth_session`.
- O `authInterceptor` anexa `Authorization: Bearer {token}` apenas em requisições iniciadas com `environment.apiUrl`.
- Em respostas `401`, o usuário deve autenticar-se novamente.

---

## 11. Integração com a GuiaTech API

A GuiaTech API recebe o nome de uma tecnologia e retorna um resumo para iniciantes, a documentação oficial e até cinco cursos ou recursos de estudo.

```http
GET https://apiguiatech.ai.studio/api/tecnologia?nome=Python
```

Exemplo de resposta:

```json
{
  "tecnologia": "Python",
  "categoria": "Linguagem de programação",
  "resumo_iniciante": "Python é uma linguagem de programação muito popular...",
  "documentacao_oficial": {
    "titulo": "Documentação Oficial do Python (pt-BR)",
    "url": "https://docs.python.org/pt-br/3/"
  },
  "cursos_e_recursos": [
    {
      "titulo": "Python para Iniciantes",
      "url": "https://learn.microsoft.com/pt-br/training/paths/beginner-python/",
      "plataforma": "Microsoft Learn",
      "tipo": "Curso",
      "gratuito": true,
      "descricao": "Trilha oficial em português..."
    }
  ]
}
```

### Comportamento no front-end

- A consulta é feita pelo `GuiaTechService` com `timeout` de 25 segundos.
- O nome consultado é o título da tecnologia aberta no modal **Sobre**.
- Durante a requisição é exibido um indicador de carregamento.
- Em caso de sucesso, a janela sobreposta mostra:
  - tecnologia e categoria;
  - resumo;
  - documentação oficial (título e URL);
  - cursos/recursos com plataforma, tipo, gratuito/pago, descrição e link externo.
- Em caso de erro, a janela exibe uma mensagem amigável e mantém o modal **Sobre** aberto, oferecendo:
  - **Tentar novamente** (refaz a consulta);
  - **Pesquisar na web** (abre uma busca no Google em nova aba).
- O botão **X**, o clique no fundo escurecido e a tecla `Esc` fecham primeiro a janela sobreposta; um novo `Esc` fecha o modal **Sobre**.
- O JWT da DevPath não é enviado à GuiaTech API.

---

## 12. Credenciais de teste

| Perfil | E-mail | Senha | Observação |
| --- | --- | --- | --- |
| Suporte | `suporte@email.com` | `123` | Admin DevPath — acesso ao painel `/suporte` |
| Usuário | `usuario@email.com` | `123` | Lucas Almeida — progresso seed `[1, 3, 4]` |
| Usuário | `usuariox@email.com` | `123` | Usuario X — progresso seed `[1, 3, 4, 5]` |
| Usuário | `usuarioy@email.com` | `123` | Usuario Y — progresso seed `[1, 2, 7]` |

> Credenciais destinadas apenas a desenvolvimento e demonstração.

---

## 13. Fluxo de uso do sistema

### Aluno

1. Acesse `http://localhost:4200`.
2. Clique em **Começar** ou vá para `/home`.
3. No **Passo 1**, clique em uma área para expandir o card e rolar até a trilha.
4. No **Passo 2**, expanda os níveis e marque as tecnologias concluídas.
5. Clique em **Sobre** em uma tecnologia para ver sua descrição.
6. Clique em **+ Informações e links para estudo** para abrir os dados da GuiaTech.
7. Faça login em `/login` para salvar o progresso na conta; visitantes mantêm apenas um rascunho local.

### Suporte

1. Acesse `http://localhost:4200/suporte/login`.
2. Entre com uma conta de suporte.
3. No painel `/suporte`, alterne entre as abas **Suporte**, **Áreas** e **Tecnologias**.
4. Gerencie suportes, áreas, níveis, tecnologias e vínculos.
5. As alterações aparecem imediatamente no roadmap exibido aos alunos.

### Visitante

- Pode navegar pela landing page e pelo roadmap sem login.
- O progresso marcado fica salvo apenas no navegador e não é sincronizado com o servidor.

---

## 14. Build de produção

```bash
npm run build
```

Os artefatos são gerados em `dist/devpath-web/browser`. Publique o conteúdo dessa pasta em um servidor estático ou serviço de hospedagem.

Antes de publicar, confira em `src/environments/environment.ts`:

- `apiUrl` com a URL pública da DevPath API;
- `guiaTechApiUrl` com o endpoint público da GuiaTech API;
- CORS do back-end liberando a origem pública do front-end.

---

## 15. Solução de problemas

| Sintoma | Causa provável | Solução |
| --- | --- | --- |
| Página em branco ou erro ao carregar o roadmap | Back-end não está em execução ou `apiUrl` incorreta | Suba a DevPath API em `http://localhost:5096` e confira `environment.ts` |
| Erro de CORS no navegador | Front-end rodando fora de `http://localhost:4200` | Use a porta `4200` ou ajuste a política CORS no back-end |
| Login retorna erro de conexão | Back-end fora do ar ou URL errada | Verifique `apiUrl` e o terminal do back-end |
| Redirecionamento para `/login` ao abrir o painel | Sessão expirada ou perfil incorreto | Faça login novamente com uma conta de suporte |
| Painel de suporte sem dados | Back-end sem migrations/seeds aplicados | Execute `dotnet ef database update --project DevPath.Api` no back-end |
| GuiaTech exibe mensagem de indisponibilidade | API externa fora do ar, URL alterada ou bloqueio de rede | Verifique `guiaTechApiUrl` e o status do serviço; o restante do sistema continua funcionando |
| Erro de certificado HTTPS no login | Back-end em perfil HTTPS com certificado self-signed | Use o perfil HTTP ou confie no certificado de desenvolvimento |
| Build falha por tamanho de bundle | Novos componentes ultrapassaram os budgets do Angular | Revise `angular.json` (budgets de `initial`/`anyComponentStyle`) |

---

## 16. Projetos relacionados

| Projeto | Descrição | Repositório |
| --- | --- | --- |
| **DevPath API** | Back-end ASP.NET Core 10 + MySQL, autenticação JWT, roadmap e progresso | [EduardoDevIdea/devpath-api](https://github.com/EduardoDevIdea/devpath-api) |
| **GuiaTech API** | Serviço externo de informações e links de estudo por tecnologia | `https://apiguiatech.ai.studio/api/tecnologia` |

---

## Licença

Projeto desenvolvido para fins educacionais e de demonstração. Consulte os responsáveis pelo repositório antes de reutilizar o código em produção.
