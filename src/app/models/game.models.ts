export interface Player {
  name: string;
  maxHealth: number;
  currentHealth: number;
  sprite: Sprite;
  specialAttackCooldown: number;
}

export interface Enemy {
  id: number;
  name: string;
  type: 'blue' | 'red';
  maxHealth: number;
  currentHealth: number;
  sprite: Sprite;
  turnCounter: number;
}

export interface Sprite {
  idle: string;
  attack: string;
  hurt: string;
  current: 'idle' | 'attack' | 'hurt';
}

export type GameAction = 'attack' | 'special-attack' | 'heal' | 'give-up';

export interface BattleState {
  player: Player;
  enemy: Enemy;
  currentTurn: 'player' | 'enemy';
  turnNumber: number;
  isGameOver: boolean;
  winner: 'player' | 'enemy' | null;
  battleLog: BattleLogEntry[];
}

export interface BattleLogEntry {
  turn: number;
  actor: 'player' | 'enemy';
  action: string;
  damage?: number;
  healing?: number;
  message: string;
}

export interface BattleResult {
  winner: 'player' | 'enemy';
  turnsUsed: number;
  playerHealthRemaining: number;
  points: number;
  enemy: string;
}

export interface RankingEntry {
  id: number;
  playerName: string;
  points: number;
  enemy: string;
  turnsUsed: number;
  healthRemaining: number;
  date: string;
}

export interface SaveRankingData {
  playerName: string;
  points: number;
  enemy: string;
  turnsUsed: number;
  healthRemaining: number;
}
