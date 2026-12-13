# PMS 2627
Aplicação mobile desenvolvida no âmbito da unidade curricular de PMS, utilizando React Native e Expo. O Supabase é utilizado como backend para autenticação e gestão de dados.

## Tecnologias

- **React Native** – Desenvolvimento mobile.
- **Expo** – Ambiente de desenvolvimento.
- **TypeScript** – Linguagem de programação.
- **Expo Router** – Navegação entre ecrãs.
- **Supabase** – Autenticação e base de dados.

## Requisitos

- Node.js e npm.
- Expo Go (Android/iOS) ou emulador Android.

## Começar

1. Abre o projeto no VS Code.
2. Abre um terminal integrado (**Terminal > Novo Terminal**) e confirma que estás na pasta do projeto.
3. Instala as dependências (só é necessário na primeira vez):

```bash
npm install
```

### Executar com o Expo Go

No terminal do VS Code, executa:

```bash
npm start
```

Abre o Expo Go no telemóvel e lê o QR Code apresentado no terminal ou na página aberta pelo Expo.

### Executar num emulador Android

Inicia primeiro um emulador Android e, no terminal do VS Code, executa:

```bash
npx expo start --android
```

## Estrutura

- `src/app/` – Ecrãs e navegação da aplicação, organizados por autenticação, separadores e páginas.
- `src/components/` – Componentes reutilizáveis.
- `src/context/` – Contextos partilhados da aplicação.
- `src/lib/` – Integrações e lógica reutilizável, incluindo Supabase.
- `src/styles/` – Estilos organizados por ecrã e secção.
- `assets/` – Imagens e recursos.
- `supabase/` – Scripts SQL para configurar tabelas e operações na base de dados.

## Serviço de email

O envio de emails é feito através do serviço integrado do Supabase.

**Limitação:** o serviço gratuito tem limites de envio bastante reduzidos (Max. 2 por hora), sendo adequado sobretudo para desenvolvimento e testes. Para enviar emails a mais utilizadores, será necessário configurar um serviço SMTP externo, como o Resend, com um domínio próprio verificado.

