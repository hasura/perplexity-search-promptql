## Combine Private Data with Perplexity Sonar Search

Supports web search in realtime to query Perplexity. Use this to combine your private data and enrich with public data from Perplexity Sonar Models.

> New to PromptQL? Head to [https://promptql.hasura.io](https://promptql.hasura.io) to learn more.

## Getting started

### Clone project

```bash
git clone git@github.com:hasura/perplexity-search-promptql.git
cd perplexity-search-promptql
```

### Configure API Key

Get your Perplexity API key from [https://www.perplexity.ai/settings/api](https://www.perplexity.ai/settings/api).

```bash
cp .env.sample .env
```

```bash
.env
PERPLEXITY_API_KEY=""
```

### Setup DDN Project

```bash
ddn project init
```

### Build your Supergraph

```bash
ddn supergraph build local
```

### Run PromptQL API, Engine and Connector

```bash
ddn run docker-start
```

### Open PromptQL Playground

```bash
ddn console --local
```
