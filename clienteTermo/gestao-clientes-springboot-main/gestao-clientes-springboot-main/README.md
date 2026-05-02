# Gestão de Clientes - Spring Boot + MongoDB

Projeto baseado na arquitetura da imagem: duas APIs separadas, cada uma com seu banco MongoDB.

## Estrutura

- `APICliente` - porta `8081`, banco `ClienteDB`
- `APITermoUso` - porta `8082`, banco `TermoUsoDB`

Cada API possui as camadas:

- `model`
- `repository`
- `service`
- `controller`

## Subir o MongoDB

Na pasta principal do projeto:

```bash
docker compose up -d
```

## Executar a API de Cliente

```bash
cd APICliente
mvn spring-boot:run
```

Endpoints:

```http
POST http://localhost:8081/clientes
GET  http://localhost:8081/clientes
```

Exemplo POST:

```json
{
  "nome": "João Silva",
  "telefone": "16999999999",
  "email": "joao@email.com",
  "termoUso": true
}
```

## Executar a API de Termo de Uso

```bash
cd APITermoUso
mvn spring-boot:run
```

Endpoints:

```http
POST http://localhost:8082/termos-uso
GET  http://localhost:8082/termos-uso
```

Exemplo POST:

```json
{
  "descricao": "Aceite dos termos de uso do sistema",
  "data": "2026-04-30",
  "status": true
}
```

## Configuração MongoDB

As configurações estão nos arquivos `application.properties` de cada API.

APICliente:

```properties
spring.data.mongodb.uri=mongodb://localhost:27017/ClienteDB
```

APITermoUso:

```properties
spring.data.mongodb.uri=mongodb://localhost:27017/TermoUsoDB
```
