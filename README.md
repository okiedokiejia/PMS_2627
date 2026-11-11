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

```bash
npm install
npm start
```

Ler o QR Code com o Expo Go no mobile.

## Estrutura

- `app/` – Ecrãs e navegação.
- `components/` – Componentes reutilizáveis.
- `assets/` – Imagens e recursos.
- `lib/` – Configuração do Supabase.

## Serviço de email

O envio de emails é feito através do serviço integrado do Supabase.

**Limitação:** o serviço gratuito tem limites de envio bastante reduzidos (Max. 2 por hora), sendo adequado sobretudo para desenvolvimento e testes. Para enviar emails a mais utilizadores, será necessário configurar um serviço SMTP externo, como o Resend, com um domínio próprio verificado.

