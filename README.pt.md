# Frontend do PetHealth

Aplicação web em Angular para acompanhar a saúde e os cuidados dos pets. O
frontend permite gerenciar pets, registrar peso e refeições, consultar o diário
alimentar e acessar o perfil de cada animal.

Versões disponíveis: [English](README.md) | [Espanhol](README.es.md)

## Funcionalidades

- Cadastro e login com Google Authentication/Firebase
- Configuração inicial do pet
- Troca entre vários pets
- Painel com resumo de peso e consumo diário
- Histórico de peso
- Registro de refeições e dados de saúde
- Cadastro de alimentos e plano alimentar diário
- Perfil do pet, personalização e preferências de tema
- Interface em português, inglês e espanhol
- Persistência local no navegador com `localStorage`

## Tecnologias

- Angular 22
- TypeScript 6
- RxJS 7
- Firebase Authentication
- Angular Router
- `@ngx-translate/core`
- SCSS
- Vitest

## Requisitos

- Node.js e npm
- Projeto configurado no Firebase Authentication
- API PetHealth disponível em `http://localhost:3000`

## Instalação

```bash
npm install
```

Copie o arquivo de exemplo e preencha os dados do aplicativo web do Firebase:

**Prompt de comando do Windows**

```bash
copy .env.example .env
```

**Windows PowerShell**

```powershell
Copy-Item .env.example .env
```

Preencha o arquivo `.env`:

```dotenv
FIREBASE_API_KEY=
FIREBASE_AUTH_DOMAIN=
FIREBASE_PROJECT_ID=
FIREBASE_STORAGE_BUCKET=
FIREBASE_MESSAGING_SENDER_ID=
FIREBASE_APP_ID=
```

A configuração do Firebase é incluída publicamente no bundle do frontend.
Restrinja o uso da chave no Google Cloud Console e habilite o provedor Google no
Firebase Authentication. Nunca adicione credenciais de administrador ou arquivos
de conta de serviço.

Antes dos comandos `npm start`, `npm run build`, `npm run watch` e `npm test`,
o script `scripts/generate-firebase-config.mjs` gera
`src/app/core/services/firebase-config.generated.ts` a partir do `.env`.

## Execução local

Com a API rodando na porta `3000`, inicie o frontend:

```bash
npm start
```

Acesse `http://localhost:4200/`.

O proxy do Angular CLI, configurado em `proxy.conf.json`, encaminha as chamadas
para `/api/*` até `http://localhost:3000`.

## Scripts

```bash
npm start        # Gera a configuração do Firebase e inicia o servidor
npm run build    # Gera a configuração e cria o build de produção
npm run watch    # Gera a configuração e inicia o build em modo watch
npm test         # Gera a configuração e executa os testes unitários
npm run ng -- <comando>
                 # Executa comandos do Angular CLI
```

## Rotas

| Rota | Página |
| --- | --- |
| `/` | Dashboard |
| `/welcome` | Tela de boas-vindas |
| `/login` | Login |
| `/register` | Cadastro |
| `/setup` | Configuração do primeiro pet |
| `/pets/new` | Cadastro de outro pet |
| `/weight` | Evolução do peso |
| `/records/new` | Novo registro |
| `/food-diary` | Diário alimentar |
| `/foods` | Alimentos |
| `/profile` | Perfil |
| `/profile/customization` | Personalização do pet |

## Estrutura do projeto

```text
src/
  app/
    core/
      components/   # Componentes compartilhados
      models/       # Tipos e modelos de dados
      services/     # API, autenticação, estado e tema
      utils/        # Utilitários compartilhados
    features/
      auth/         # Boas-vindas, login e cadastro
      dashboard/    # Resumo principal
      food-diary/   # Histórico de alimentação
      foods/        # Cadastro de alimentos
      pet-customization/ # Configuração do pet
      profile/      # Perfil e preferências
      records/      # Formulários de registros
      weight/       # Evolução do peso
  public/
    i18n/           # Arquivos de tradução
    images/         # Imagens públicas
```

## API e autenticação

Os métodos do frontend usam `HttpClient` em caminhos relativos de `/api`. O
`firebaseAuthInterceptor` envia o token do Firebase no header
`Authorization: Bearer <token>` das requisições.

1. O usuário entra com Google pelo Firebase.
2. O frontend obtém o ID token da sessão atual.
3. O interceptor envia o token nas requisições para `/api/*`.
4. O proxy encaminha as requisições para a API na porta `3000`.

## Testes

```bash
npm test
```

Os testes usam Vitest por meio do Angular CLI.

## Build de produção

```bash
npm run build
```

Os artefatos otimizados são gerados em `dist/pet-health/browser/`.
