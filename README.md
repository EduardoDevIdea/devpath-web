# DevPath Web

Front-end Angular da plataforma **DevPath** — trilhas de aprendizado em programação — integrado à API `DevPath.Api` (ASP.NET Core + MySQL).

## Pré-requisitos

- Node.js 22+ e npm
- Backend `DevPath.Api` em execução (veja o README do backend)

## Configuração da API

A URL da API fica em `src/environments/environment.ts`:

```ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:5096/api',
  // URL base da GuiaTech API (informações e links de estudo por tecnologia)
  guiaTechApiUrl: 'https://ais-pre-2s6anoiszlomoofoymc6xc-402473735142.us-east1.run.app',
};
```

- Perfil padrão do backend (`dotnet run --project DevPath.Api --launch-profile http`): `http://localhost:5096/api` (já configurado).
- Se subir com HTTPS (`--launch-profile https`), troque para `https://localhost:7010/api`.
- O CORS do backend libera a origem `http://localhost:4200`.
- O interceptor JWT anexa o token apenas em requisições para a `apiUrl` do DevPath; a API externa GuiaTech é chamada sem o token.
- `guiaTechApiUrl` pode ser alterada caso a URL da GuiaTech API mude.

## Executar em desenvolvimento

```bash
npm install
npm start
```

Acesse `http://localhost:4200`.

## Build de produção

```bash
npm run build
```

Os artefatos são gerados em `dist/devpath-web/browser`.

## Rotas

| Rota | Descrição |
| --- | --- |
| `/` | Landing page |
| `/home` | Trilhas (Passo 1 e Passo 2) — visitante ou usuário logado |
| `/login` | Login e cadastro de usuário |
| `/suporte/login` | Login de suporte |
| `/suporte` | Painel administrativo (protegido por `roleGuard`, role `suporte`) |

## Credenciais de teste

| Perfil | E-mail | Senha |
| --- | --- | --- |
| Suporte (Admin DevPath) | `suporte@email.com` | `123` |
| Usuário | `usuario@email.com` | `123` |
| Usuário | `usuariox@email.com` | `123` |
| Usuário | `usuarioY@email.com` | `123` |

## Funcionalidades

- **Aluno:** cards do Passo 1 que expandem e rolam até a área, acordeões colapsados por padrão, botão **Recolher todas**, níveis com dica inline, checkbox compacto após o nome da tecnologia e link **Sobre** (modal com descrição).
- **GuiaTech:** no modal **Sobre** da tecnologia, o botão **+ Informações e links para estudo** consulta a GuiaTech API (`GET /api/tecnologia?nome=...`) e abre uma janela sobreposta com resumo para iniciantes, documentação oficial e até 5 cursos/recursos (plataforma, tipo, gratuito/pago e descrição). Em caso de erro (400/401/403/404/429/5xx, timeout ou falha de conexão), exibe mensagem amigável com opção de tentar novamente ou redirecionar para uma pesquisa na web.
- **Progresso:** carregado de `GET /api/progresso/me` e salvo via `PUT /api/progresso/me`; visitantes usam rascunho local (`localStorage`).
- **Suporte:** abas Suporte, Áreas e Tecnologias; CRUD completo de suportes, áreas, níveis, vínculos `TecnologiaArea` e tecnologias, com confirmação de exclusão e tratamento de erros da API (400/401/403/404/409).

## Stack

- Angular 22 (standalone, zoneless, signals)
- Tailwind CSS 3.4 (empacotado via PostCSS)
- Lucide (ícones SVG)
