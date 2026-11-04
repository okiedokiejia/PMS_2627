# PMS 2627
Base mobile criada com React Native, Expo, TypeScript e Expo Router. 

## Começar

```bash
npm install
npm start
```

Depois, usa a aplicação Expo Go para ler o QR code. 
Para abrir no emulador Android, executa `npm run android`. 
O simulador iOS requer macOS; num iPhone, podes usar Expo Go.

## Estrutura

- `app/`: ecrãs e navegação. O ficheiro `app/index.tsx` é o ecrã inicial.
- `app/_layout.tsx`: configuração base da navegação.
- `assets/`: recursos da aplicação, como ícones.

Para criar um ecrã, adiciona um ficheiro ou pasta em `app/`; o Expo Router trata da rota automaticamente.