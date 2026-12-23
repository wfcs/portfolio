# Flux | Portfólio de Walisson Felipe

Site da Flux, consultoria de dados. Responde cinco perguntas de negócio com exemplos interativos.

**No ar:** https://wfcs.github.io/portfolio/ (em inglês: `?lang=en`)

## Casos

| Caso | Pergunta | Formato |
|---|---|---|
| Frota | Quanto custa rodar cada caminhão? | Página e painel em Power BI |
| Vendas | Qual loja não vai bater a meta? | Página interativa |
| Estoque | Quanto dinheiro está parado no estoque? | Página interativa |
| Caixa | Em que semana o caixa aperta? | Página interativa |
| Clientes | Quais clientes pararam de comprar? | Página interativa |

Todos os casos são demonstrações com dados fictícios.

## Estrutura

```
index.html            página única
src/styles.css        estilos
src/script.js         dados, cálculos, gráficos em SVG e troca de idioma
src/fonts/            Outfit e Figtree
src/img/              logo, foto e imagem de compartilhamento
src/dados_linkedin/   currículo e perfil do LinkedIn
```

HTML, CSS e JavaScript puros, sem etapa de build. Para abrir no computador:

```bash
python -m http.server 8000
```

O texto em português fica no HTML e a tradução no atributo `data-en` do mesmo elemento.

## Contato

[LinkedIn](https://linkedin.com/in/wfcs93) · [GitHub](https://github.com/wfcs) · [felipesilva@fluxbi.com.br](mailto:felipesilva@fluxbi.com.br)
