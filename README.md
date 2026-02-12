# Nestjs API Template

Utilize este template para criar a sua API NestJS dentro de um Docker Container.

Antes de iniciar o projeto a partiir do template, verifique os TODO's e substitua pelos valores corretos

## Development Start

```bash
docker compose up --build
```

## Execução de testes

- "attach" ao container para executar os testes.
- Caso não deseje obter os relatórios de cobertura, remova o sufixo `:cov`dos comandos abaixo

### Teste unitário

```bash
npm run test:cov
```

### Teste e2e

```bash
npm run test:e2e:cov
```
