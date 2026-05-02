# Frontend - Gestão de Clientes

Frontend simples usando HTML, CSS e JavaScript puro para consumir duas APIs Spring Boot:

- API Cliente: `http://localhost:8081/clientes`
- API Termo de Uso: `http://localhost:8082/termos-uso`

## Como executar

Opção 1: abrir o arquivo `index.html` no navegador.

Opção 2: usar uma extensão como Live Server no VS Code.

## Importante sobre CORS

Nas APIs Spring Boot, libere o CORS nos controllers:

```java
@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/clientes")
public class ClienteController {
    // endpoints
}
```

E no controller de termos:

```java
@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/termos-uso")
public class TermoUsoController {
    // endpoints
}
```

## Endpoints esperados

### Clientes

POST `/clientes`

```json
{
  "nome": "João Silva",
  "telefone": "(16) 99999-9999",
  "email": "joao@email.com",
  "termoUso": true
}
```

GET `/clientes`

### Termos de Uso

POST `/termos-uso`

```json
{
  "descricao": "Termo de uso versão 1.0",
  "data": "2026-04-30",
  "status": true
}
```

GET `/termos-uso`
