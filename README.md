# NestJS Project with Docker

Este é um projeto NestJS configurado para rodar com Docker. Ele inclui um banco de dados PostgreSQL pronto para uso. Siga as instruções abaixo para configurar o ambiente.

## Pré-requisitos

- [Docker](https://www.docker.com/get-started) e [Docker Compose](https://docs.docker.com/compose/) instalados.
- Node.js (versão LTS recomendada) e npm ou yarn instalados.

## Configuração inicial

1. Clone o repositório:
   ```bash
   git clone <URL_DO_REPOSITORIO>
   cd <NOME_DO_PROJETO>
   ```

2. Crie um arquivo `.env` no diretório raiz seguindo o arquivo `.env.example` ou configure manualmente utilizando as seguintes variáveis (altere os valores):
   ```dotenv
   POSTGRES_USER=seuusuariodopostgre
   POSTGRES_PASSWORD=senhadoseuusuario
   POSTGRES_DB=nomedoseubancodedados
   PGDATA=/data/postgres
   ```

3. Suba os containers Docker:
   ```bash
   npm run docker:up
   ```

4. Instale as dependências do projeto:
   ```bash
   npm install
   ```

5. O projeto estará disponível em `http://localhost:3000` (ou a porta configurada).

## Comandos úteis

- **Subir os containers**: 
  ```bash
  npm run docker:up
  ```

- **Derrubar os containers**:
  ```bash
  npm run docker:down
  ```

- **Limpar os volumes do Docker** (atenção: apaga os dados do banco!):
  ```bash
  npm run docker:prune
  ```

- **Rodar o projeto em desenvolvimento**:
  ```bash
  npm run start:dev
  ```

---

## Estrutura do projeto

```
├── docker-compose.yml   # Configuração do Docker Compose
├── package.json         # Scripts e dependências do projeto
├── src/                 # Código-fonte do NestJS
├── .env                 # Variáveis de ambiente
└── README.md            # Instruções do projeto
```