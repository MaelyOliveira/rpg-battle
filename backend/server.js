const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

const rankingFile = path.join(__dirname, 'ranking.json');

if (!fs.existsSync(rankingFile)) {
  fs.writeFileSync(rankingFile, JSON.stringify([]));
}

function readRanking() {
  try {
    const data = fs.readFileSync(rankingFile, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading ranking:', error);
    return [];
  }
}

function saveRanking(ranking) {
  try {
    fs.writeFileSync(rankingFile, JSON.stringify(ranking, null, 2));
    return true;
  } catch (error) {
    console.error('Error saving ranking:', error);
    return false;
  }
}

app.get('/api/ranking', (req, res) => {
  try {
    const ranking = readRanking();
    const sortedRanking = ranking
      .sort((a, b) => b.points - a.points)
      .slice(0, 10);

    res.json(sortedRanking);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching ranking' });
  }
});

app.post('/api/ranking', (req, res) => {
  try {
    const { playerName, points, enemy, turnsUsed, healthRemaining } = req.body;

    if (!playerName || typeof points !== 'number') {
      return res.status(400).json({ error: 'Player name and points are required' });
    }

    const ranking = readRanking();

    const newEntry = {
      id: Date.now(),
      playerName: playerName.substring(0, 20),
      points,
      enemy: enemy || 'Unknown',
      turnsUsed: turnsUsed || 0,
      healthRemaining: healthRemaining || 0,
      date: new Date().toISOString()
    };

    ranking.push(newEntry);

    if (saveRanking(ranking)) {
      res.status(201).json({ message: 'Score saved successfully', entry: newEntry });
    } else {
      res.status(500).json({ error: 'Error saving score' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/api/enemies', (req, res) => {
  const enemies = [
    {
      id: 1,
      name: 'Ninja Azul',
      type: 'blue',
      health: 100
    },
    {
      id: 2,
      name: 'Ninja Vermelho',
      type: 'red',
      health: 120
    }
  ];

  res.json(enemies);
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📊 API available at http://localhost:${PORT}/api`);
});

module.exports = app;
