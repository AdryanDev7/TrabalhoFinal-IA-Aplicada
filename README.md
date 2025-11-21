# 🎮 GameZone - Catálogo Inteligente com GameMaster AI

![Project Status](https://img.shields.io/badge/Status-Concluído-green)
![Course](https://img.shields.io/badge/Curso-IA%20Aplicada-blue)

Este projeto foi desenvolvido como requisito para a conclusão da disciplina de **Inteligência Artificial Aplicada**. Trata-se de um catálogo de jogos interativo onde o usuário conversa com um assistente virtual (GameMaster AI) capaz de listar jogos existentes e cadastrar novos títulos em um banco de dados em tempo real.

---

## 🛠️ Tecnologias Utilizadas

O projeto utiliza uma arquitetura moderna integrando Front-end, Automação Low-Code, IA Generativa e Banco de Dados em Nuvem.

* **Front-end:** ![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
* **Back-end & Workflow:** ![n8n](https://img.shields.io/badge/n8n-FF6584?style=flat&logo=n8n&logoColor=white) ![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat&logo=docker&logoColor=white)
* **Inteligência Artificial:** ![Google Gemini](https://img.shields.io/badge/Google%20Gemini-8E75B2?style=flat&logo=google&logoColor=white)
* **Banco de Dados:** ![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=flat&logo=supabase&logoColor=white)
* **Conexão:** ![Axios](https://img.shields.io/badge/Axios-5A29E4?style=flat&logo=axios&logoColor=white)

---

## 🚀 Funcionalidades

* **💬 Chatbot Inteligente:** Um assistente com personalidade "Gamer" que entende linguagem natural.
* **📋 Listagem de Jogos:** O usuário pode perguntar "Quais jogos estão disponíveis?" e a IA consulta o banco de dados e retorna a lista formatada.
* **💾 Cadastro Automatizado:** O usuário pode pedir "Cadastre o jogo X, preço Y..." e a IA extrai as informações e salva no banco de dados automaticamente.
* **🧠 Memória de Conversa:** O assistente lembra do contexto da conversa (ex: nome do jogo mencionado anteriormente).

---

## ⚙️ Arquitetura do Projeto

O sistema funciona através da comunicação entre o cliente (React) e um workflow de automação (n8n):

1.  **React:** Captura a mensagem do usuário e envia via API (`POST`) para o n8n.
2.  **n8n (Webhook):** Recebe a mensagem.
3.  **AI Agent (Gemini):** Interpreta a intenção do usuário.
    * Se for busca: Aciona a ferramenta `Get many rows` do Supabase.
    * Se for cadastro: Aciona a ferramenta `Create a row` do Supabase.
4.  **Supabase:** Executa a operação no banco de dados PostgreSQL.
5.  **Resposta:** O n8n devolve a resposta gerada pela IA para o front-end exibir.

---

## 📦 Como Rodar o Projeto

### Pré-requisitos
* Node.js instalado.
* Docker Desktop instalado e rodando.
* Conta no Supabase e no Google AI Studio.

### Passo 1: Configurar o Back-end (n8n)

1.  Certifique-se de que o Docker está rodando.
2.  Execute o comando para iniciar o n8n:
    ```bash
    docker run -it --rm --name n8n -p 5678:5678 n8nio/n8n
    ```
3.  Acesse `http://localhost:5678`.
4.  Importe o arquivo de workflow `workflow-game-master.json` que está na raiz deste repositório.
5.  Configure as credenciais dentro dos nós do n8n:
    * **Google Gemini:** Adicione sua API Key.
    * **Supabase:** Adicione sua URL e Service Role Secret.
6.  Ative o workflow (Switch "Active").

### Passo 2: Configurar o Front-end (React)

1.  Clone este repositório e entre na pasta:
    ```bash
    cd catalogo-de-jogos
    ```
2.  Instale as dependências:
    ```bash
    npm install
    ```
3.  Verifique no arquivo `src/Chatbot.js` se a constante `CHATBOT_URL` corresponde à URL do Webhook de produção do seu n8n local.
4.  Inicie a aplicação:
    ```bash
    npm start
    ```
5.  Acesse `http://localhost:3000` no seu navegador.

---

## 📸 Demonstração

*O assistente sendo capaz de cadastrar um jogo e listá-lo logo em seguida:*

> **Usuário:** "Cadastre o jogo Spider-Man 2, preço 250, gênero Ação."
>
> **GameMaster AI:** "Sucesso! 🕸️ O jogo Spider-Man 2 foi adicionado ao inventário!"

---

## 👨‍💻 Autor

**Adryan Lima**
*Desenvolvedor FullStack em formação - Residência em TIC/Software Serratec*

---
