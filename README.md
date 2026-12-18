# DevPath Web

Front-end Angular da plataforma **DevPath** — trilhas de aprendizado em programação — integrado à API `DevPath.Api` (ASP.NET Core + MySQL).

## Pré-requisitos

- Node.js 22+ e npm
- Backend `DevPath.Api` em execução (veja o README do backend)

## Configuração da API

A URL da API fica em `src/environments/environment.ts`:

```ts
export const environment = {
  apiUrl: 'http://localhost:5096/api',
};
```

- Perfil padrão do backend (`dotnet run --project DevPath.Api --launch-profile http`): `http://localhost:5096/api` (já configurado).
- Se subir com HTTPS (`--launch-profile https`), troque para `https://localhost:7010/api`.
- O CORS do backend libera a origem `http://localhost:4200`.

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
- **Progresso:** carregado de `GET /api/progresso/me` e salvo via `PUT /api/progresso/me`; visitantes usam rascunho local (`localStorage`).
- **Suporte:** abas Suporte, Áreas e Tecnologias; CRUD completo de suportes, áreas, níveis, vínculos `TecnologiaArea` e tecnologias, com confirmação de exclusão e tratamento de erros da API (400/401/403/404/409).

## Stack

- Angular 22 (standalone, zoneless, signals)
- Tailwind CSS 3.4 (empacotado via PostCSS)
- Lucide (ícones SVG)
