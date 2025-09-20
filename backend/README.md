# Batalha FPF - Backend

Backend para o jogo Batalha FPF desenvolvido em Node.js com Express.

## 🚀 Como executar

1. Instalar dependências:
```bash
npm install
```

2. Executar o servidor:
```bash
npm start
```

3. Para desenvolvimento (com auto-reload):
```bash
npm run dev
```

O servidor estará disponível em `http://localhost:3000`

## 📊 API Endpoints

### GET /api/ranking
Retorna o ranking dos jogadores (top 10)

### POST /api/ranking
Salva uma nova pontuação no ranking

Exemplo de corpo da requisição:
```json
{
  "playerName": "Jogador",
  "points": 1500,
  "enemy": "Ninja Azul",
  "turnsUsed": 8,
  "healthRemaining": 65
}
```

### GET /api/enemies
Retorna lista de inimigos disponíveis

### GET /api/health
Health check do servidor

## 💾 Armazenamento

Os dados são salvos localmente no arquivo `ranking.json`.
