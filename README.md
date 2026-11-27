# Swim Tracker — App Mobile de Natação

Aplicativo mobile desenvolvido em **React Native + Expo** durante as aulas do **SENAI (Desenvolvimento de Sistemas)** para acompanhar treinos, equipamentos e evolução na natação.

> Este projeto é distinto do repositório [`Android`](https://github.com/Nocyambr/Android) (guia introdutório com 3 telas): o **Swim Tracker** possui autenticação entre telas e um dashboard completo com 4 abas.

## Telas e funcionalidades

- **Welcome:** apresentação do Swim Tracker com navegação para cadastro ou login.
- **Cadastro e Login:** validação de formulário com feedback visual, criação de conta em contexto (`AuthContext`) e acesso rápido com conta de demonstração.
- **Dashboard (4 abas):**
  - **Início:** card da próxima aula, lista interativa de equipamentos (toque para alternar status) e resumo semanal.
  - **Aulas:** agenda de treinos onde marcar/desmarcar aulas atualiza o progresso em tempo real.
  - **Progresso:** distância percorrida no mês, aulas concluídas e barra de meta mensal.
  - **Perfil:** dados do usuário autenticado e opção de sair da conta.

## Tecnologias

- React Native 0.86
- Expo 57
- React Navigation (Native Stack)
- React Native Web

## Como executar localmente

```bash
npm install
npm start
```

Atalhos disponíveis:

```bash
npm run android
npm run ios
npm run web
```
