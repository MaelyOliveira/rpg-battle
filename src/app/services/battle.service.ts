import { Injectable } from '@angular/core';
import { Player, Enemy, BattleState, GameAction, BattleLogEntry, Sprite } from '../models/game.models';

@Injectable({
  providedIn: 'root'
})
export class BattleService {

  constructor() { }

  createPlayer(name: string): Player {
    const playerSprite: Sprite = {
      idle: 'assets/images/mc_idle.png',
      attack: 'assets/images/mc_attack.png',
      hurt: 'assets/images/mc_hurt.png',
      current: 'idle'
    };

    return {
      name: name || 'Jogador',
      maxHealth: 100,
      currentHealth: 100,
      sprite: playerSprite,
      specialAttackCooldown: 0
    };
  }

  createEnemy(type: 'blue' | 'red'): Enemy {
    const enemySprite: Sprite = {
      idle: `assets/images/${type}_idle.png`,
      attack: `assets/images/${type}_attack.png`,
      hurt: `assets/images/${type}_hurt.png`,
      current: 'idle'
    };

    if (type === 'blue') {
      return {
        id: 1,
        name: 'Ninja Azul',
        type: 'blue',
        maxHealth: 100,
        currentHealth: 100,
        sprite: enemySprite,
        turnCounter: 0
      };
    } else {
      return {
        id: 2,
        name: 'Ninja Vermelho',
        type: 'red',
        maxHealth: 100,
        currentHealth: 100,
        sprite: enemySprite,
        turnCounter: 0
      };
    }
  }

  initBattle(playerName: string, enemyType: 'blue' | 'red'): BattleState {
    const player = this.createPlayer(playerName);
    const enemy = this.createEnemy(enemyType);

    return {
      player,
      enemy,
      currentTurn: 'player',
      turnNumber: 1,
      isGameOver: false,
      winner: null,
      battleLog: []
    };
  }

  processPlayerAction(battleState: BattleState, action: GameAction): BattleState {
    const newState = { ...battleState };
    let logEntry: BattleLogEntry;

    if (newState.player.specialAttackCooldown > 0) {
      newState.player.specialAttackCooldown--;
    }

    switch (action) {
      case 'attack':
        const playerDamage = this.getRandomDamage(5, 10);
        newState.enemy.currentHealth = Math.max(0, newState.enemy.currentHealth - playerDamage);
        newState.player.sprite.current = 'attack';
        newState.enemy.sprite.current = 'hurt';

        logEntry = {
          turn: newState.turnNumber,
          actor: 'player',
          action: 'Ataque Básico',
          damage: playerDamage,
          message: `Jogador usou "Ataque Básico" (-${playerDamage} pontos de vida)`
        };
        break;

      case 'special-attack':
        if (newState.player.specialAttackCooldown > 0) {
          return newState;
        }

        const specialDamage = this.getRandomDamage(10, 20);
        newState.enemy.currentHealth = Math.max(0, newState.enemy.currentHealth - specialDamage);
        newState.player.sprite.current = 'attack';
        newState.enemy.sprite.current = 'hurt';
        newState.player.specialAttackCooldown = 2;

        logEntry = {
          turn: newState.turnNumber,
          actor: 'player',
          action: 'Ataque Especial',
          damage: specialDamage,
          message: `Jogador usou "Ataque Especial" (-${specialDamage} pontos de vida)`
        };
        break;

      case 'heal':
        const healAmount = this.getRandomDamage(5, 15);
        const actualHeal = Math.min(healAmount, newState.player.maxHealth - newState.player.currentHealth);
        newState.player.currentHealth += actualHeal;
        newState.player.sprite.current = 'idle';

        logEntry = {
          turn: newState.turnNumber,
          actor: 'player',
          action: 'Curar',
          healing: actualHeal,
          message: `Jogador usou "Curar" (+${actualHeal} pontos de vida)`
        };
        break;

      case 'give-up':
        newState.isGameOver = true;
        newState.winner = 'enemy';

        logEntry = {
          turn: newState.turnNumber,
          actor: 'player',
          action: 'Desistir',
          message: `Jogador desistiu da batalha!`
        };
        break;

      default:
        return newState;
    }

    newState.battleLog.push(logEntry);

    if (newState.enemy.currentHealth <= 0) {
      newState.isGameOver = true;
      newState.winner = 'player';
    }

    return newState;
  }

  processEnemyTurn(battleState: BattleState): BattleState {
    const newState = { ...battleState };
    let logEntry: BattleLogEntry;

    newState.enemy.turnCounter++;

    if (newState.enemy.turnCounter % 3 === 0) {
      const specialDamage = this.getRandomDamage(8, 16);

      newState.player.currentHealth = Math.max(0, newState.player.currentHealth - specialDamage);
      newState.enemy.sprite.current = 'attack';
      newState.player.sprite.current = 'hurt';

      logEntry = {
        turn: newState.turnNumber,
        actor: 'enemy',
        action: 'Ataque Especial',
        damage: specialDamage,
        message: `Inimigo usou "Ataque Especial" (-${specialDamage} pontos de vida)`
      };
    } else {
      const basicDamage = this.getRandomDamage(6, 12);

      newState.player.currentHealth = Math.max(0, newState.player.currentHealth - basicDamage);
      newState.enemy.sprite.current = 'attack';
      newState.player.sprite.current = 'hurt';

      logEntry = {
        turn: newState.turnNumber,
        actor: 'enemy',
        action: 'Ataque Básico',
        damage: basicDamage,
        message: `Inimigo usou "Ataque Básico" (-${basicDamage} pontos de vida)`
      };
    }

    newState.battleLog.push(logEntry);

    if (newState.player.currentHealth <= 0) {
      newState.isGameOver = true;
      newState.winner = 'enemy';
    }

    return newState;
  }

  getRandomDamage(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  nextTurn(battleState: BattleState): BattleState {
    const newState = { ...battleState };

    if (newState.currentTurn === 'player') {
      newState.currentTurn = 'enemy';
    } else {
      newState.currentTurn = 'player';
      newState.turnNumber++;
    }

    return newState;
  }

  resetSprites(battleState: BattleState): BattleState {
    const newState = { ...battleState };
    newState.player.sprite.current = 'idle';
    newState.enemy.sprite.current = 'idle';
    return newState;
  }

  calculateScore(params: { winner: 'player' | 'enemy', turnsUsed: number, playerHealthRemaining: number, enemyType: string }): number {
    if (params.winner !== 'player') return 0;

    const score = Math.floor((params.playerHealthRemaining * 1000) / params.turnsUsed);
    return score;
  }
}
