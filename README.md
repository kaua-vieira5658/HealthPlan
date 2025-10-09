# 🩺 Health-Plan — Backend

O **Health-Plan** é um projeto completo, desenvolvido com o objetivo de **gerar planos alimentares personalizados** com base nas características do usuário — como idade, peso, altura, nível de atividade física e objetivo nutricional.  

O backend utiliza o **Google Gemini** como agente de IA nutricionista, responsável por gerar planos alimentares semanais a partir de diretrizes nutricionais documentadas e de informações fornecidas pelo usuário.

---

## 📘 Sobre o Projeto

O **Health-Plan Backend** é a API responsável por:

- Receber os dados do usuário;
- Validar e processar as informações com segurança;
- Consultar o modelo **Gemini** para gerar recomendações nutricionais personalizadas;
- Retornar ao frontend um plano alimentar completo para sete dias.

---

## ⚙️ Funcionalidades Principais

- 🧾 **Recebimento de dados do usuário** (idade, peso, altura, atividade física, objetivo)
- ✅ **Validação de entrada** com **Zod**
- 🧠 **Integração com o Gemini** via pacote oficial `@google/genai`
- 📄 **Leitura de documento base** (`guidelines.md`) como conhecimento técnico
- 🔄 **Envio de resposta estruturada** contendo o plano alimentar da semana
- 🌐 **CORS configurado** para comunicação segura com o frontend
- ⚡ **Servidor performático** utilizando **Fastify**

---

## 🧰 Tecnologias Utilizadas

| Tecnologia | Descrição |
|-------------|------------|
| **Fastify** | Framework web rápido e leve para criação de APIs em Node.js |
| **TypeScript** | Tipagem estática e maior segurança no código |
| **@google/genai** | SDK oficial do Google para comunicação com o modelo Gemini |
| **Zod** | Validação e tipagem segura de schemas de entrada |
| **@fastify/cors** | Configuração de CORS para integração entre frontend e backend |
| **tsx** | Executa arquivos TypeScript diretamente no ambiente Node.js |
| **dotenv** | Gerenciamento de variáveis de ambiente |

---

## 🗂️ Estrutura de Pastas 

```
src/
 ├── routes/
 │   └── plan.ts
 ├── services/
 │   ├── gemini.ts
 │   ├── prompt.ts
 │   ├── server.ts
 │   └── types.ts
knowledge/
 └── guidelines.md
.env.example
.gitignore
package.json
tsconfig.json
README.md
```

---

## 🚀 Configuração e Como Iniciar

### 1. Pré-requisitos

Certifique-se de ter o **Node.js** (versão 20 ou superior é recomendada) e o **npm** instalados no seu sistema.

### 2. Instalação das Dependências

Clone o repositório e instale todas as dependências:

```bash
git clone https://github.com/kaua-vieira5658/health-plan-backend.git
cd backend
npm install

```

### 3. Variáveis de Ambiente
O projeto exige um arquivo de variáveis de ambiente (.env) na raiz do diretório para carregar a chave da API do Gemini.

Crie um arquivo chamado .env e adicione:

Snippet de código

```
GEMINI_API_KEY="SUA_CHAVE_AQUI"
# Outras variáveis de ambiente podem ser adicionadas aqui.
```

### 🔑 Dica: Você pode obter sua chave da API Gemini no Google AI Studio (ou link direto: https://aistudio.google.com/api-keys).

### 4. Iniciando o Servidor
Para iniciar o servidor em modo de desenvolvimento, utilize o script dev. Ele ativa o hot-reload e carrega automaticamente o .env:

```

Bash

npm run dev
Comando de Execução: tsx --watch --env-file=.env src/server.ts

```

Após a inicialização, o servidor estará rodando (verifique a porta configurada em src/server.ts).

