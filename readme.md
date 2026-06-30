# Logisc — Sistema de Gestão Logística

Projeto acadêmico desenvolvido em grupo, no primeiro semestre da faculdade. O sistema simula a gestão de uma operação logística: cadastro de produtos, clientes, fornecedores, vendas e usuários, com autenticação via JWT.

Esse foi o primeiro projeto em grupo da equipe e marcou o primeiro contato prático com desenvolvimento back-end, front-end e visualização de dados trabalhando de forma integrada.

## Equipe

| Integrante | Responsabilidade |
|---|---|
| Maria Clara Matos | Back-end + Banco de dados |
| Kauã Rayson de Freitas | Back-end + Banco de dados |
| Agnaldo Souza | Dashboard (Power BI) |
| Matheus Santana | Front-end |

## Visão geral da arquitetura

```
logisc/
├── backend/      # API REST em Java + Spring Boot
├── frontend/     # HTML, CSS e JavaScript puro
```

- **Back-end**: API REST construída em Java com Spring Boot, responsável pelas regras de negócio, persistência de dados e autenticação.
- **Front-end**: interface web em HTML, CSS e JavaScript que consome a API do back-end.
- **Dashboard**: painel em Power BI com indicadores de vendas, estoque e desempenho da operação logística.

## Tecnologias utilizadas

**Back-end**
- Java 17
- Spring Boot 3.3
- Spring Web / Spring Data JPA
- MySQL
- JWT (autenticação) — `jjwt`
- Maven

**Front-end**
- HTML5
- CSS3
- JavaScript

**Dashboard**
- Power BI

## Funcionalidades implementadas

### Produtos
- Cadastrar produto (nome, preço, quantidade)
- Listar produtos
- Buscar produto por ID
- Atualizar produto
- Remover produto

### Clientes
- Cadastrar cliente
- Listar clientes

### Fornecedores
- Cadastrar fornecedor
- Listar fornecedores

### Vendas
- Registrar venda
- Listar vendas

### Usuários
- Cadastro e listagem de usuários
- Autenticação com geração de token JWT

### Dashboard (Power BI)
- Visualização de indicadores de vendas e estoque a partir dos dados do banco

## Endpoints principais da API

```
Produtos
GET    /produtos
POST   /produtos

Clientes
GET    /clientes
POST   /clientes

Fornecedores
GET    /fornecedores
POST   /fornecedores

Vendas
GET    /vendas
POST   /vendas

Usuários
GET    /users
POST   /users
```

## Como executar o projeto

### Pré-requisitos
- Java 17 instalado
- Maven (ou usar o wrapper `mvnw` incluso no projeto)
- MySQL em execução localmente
- Um navegador para abrir o front-end

### 1. Configurar o banco de dados

Crie um banco MySQL chamado `logisc_db`:

```sql
CREATE DATABASE logisc_db;
```

As credenciais de conexão ficam em `backend/src/main/resources/application.properties`. Ajuste usuário e senha conforme o seu ambiente:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/logisc_db?serverTimezone=UTC&useSSL=false
spring.datasource.username=root
spring.datasource.password=root
```

> As tabelas são criadas automaticamente pelo Hibernate (`ddl-auto=update`) na primeira execução.

### 2. Rodar

No terminal:

```bash
cd backend
./mvnw spring-boot:run
```

Ou basta rodar a classe direto pela IDE, executando a classe `BackendApplication` (botão de play no IntelliJ/Eclipse/VS Code), sem precisar do terminal.

A API ficará disponível em `http://localhost:8080`.

### 3. Abrir o front-end

Basta abrir o arquivo `frontend/html/Login.html` (ou `Home.html`) diretamente no navegador, ou servir a pasta com uma extensão como Live Server.

## Estrutura do back-end

```
src/main/java/com/meuprojetoLogisc/backend/
├── controller/    # Endpoints REST
├── entity/        # Entidades JPA (Cliente, Fornecedor, Product, User, Venda)
├── repository/    # Interfaces Spring Data JPA
├── service/       # Regras de negócio (ex: JwtService)
└── exception/     # Tratamento global de exceções
```

## Aprendizados do projeto

Este foi o primeiro projeto desenvolvido em grupo da equipe, e trouxe experiência prática em:
- Trabalho colaborativo com Git e GitHub
- Divisão de responsabilidades entre back-end, front-end e dados
- Construção de uma API REST com Spring Boot
- Modelagem de banco de dados relacional
- Autenticação de usuários com JWT
- Criação de dashboards de BI a partir de dados reais da aplicação

---

Projeto acadêmico — primeiro trabalho em grupo da equipe. 🚀