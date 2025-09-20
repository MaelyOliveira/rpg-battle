import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BattleService } from '../../services/battle.service';
import { GameService } from '../../services/game.service';
import { BattleState, GameAction, BattleResult } from '../../models/game.models';

@Component({
  selector: 'app-game',
  imports: [RouterLink, CommonModule, FormsModule],
  templateUrl: './game.component.html',
  styleUrls: ['./game.component.scss']
})
export class GameComponent implements OnInit {
  gameState: 'setup' | 'battle' | 'result' = 'setup';
  battleState: BattleState | null = null;
  playerName: string = '';
  selectedEnemy: 'blue' | 'red' = 'blue';
  battleResult: BattleResult | null = null;
  isProcessingTurn: boolean = false;
  showLog: boolean = true;
  playerNumbers: Array<{id: number, value: number, type: 'damage' | 'heal', visible: boolean}> = [];
  enemyNumbers: Array<{id: number, value: number, type: 'damage' | 'heal', visible: boolean}> = [];
  private numberId: number = 0;

  constructor(
    private battleService: BattleService,
    private gameService: GameService
  ) {}

  ngOnInit() {}

  startBattle() {
    if (!this.playerName.trim()) {
      alert('Por favor, digite seu nome!');
      return;
    }

    this.battleState = this.battleService.initBattle(this.playerName.trim(), this.selectedEnemy);
    this.gameState = 'battle';
  }

  playerAction(action: GameAction) {
    if (!this.battleState || this.isProcessingTurn || this.battleState.currentTurn !== 'player') {
      return;
    }

    this.isProcessingTurn = true;

    const prevEnemyHealth = this.battleState.enemy.currentHealth;
    const prevPlayerHealth = this.battleState.player.currentHealth;

    this.battleState = this.battleService.processPlayerAction(this.battleState, action);

    if (action === 'attack' || action === 'special-attack') {
      const damage = prevEnemyHealth - this.battleState!.enemy.currentHealth;
      if (damage > 0) {
        this.showNumber('enemy', damage, 'damage');
      }
    } else if (action === 'heal') {
      const heal = this.battleState!.player.currentHealth - prevPlayerHealth;
      if (heal > 0) {
        this.showNumber('player', heal, 'heal');
      }
    }

    if (this.battleState!.isGameOver) {
      this.endBattle();
      return;
    }

    this.battleState = this.battleService.nextTurn(this.battleState);

    setTimeout(() => {
      if (this.battleState && !this.battleState.isGameOver) {
        const prevPlayerHealth2 = this.battleState.player.currentHealth;

        this.battleState = this.battleService.processEnemyTurn(this.battleState);

        const playerDamage = prevPlayerHealth2 - this.battleState!.player.currentHealth;
        if (playerDamage > 0) {
          this.showNumber('player', playerDamage, 'damage');
        }

        if (this.battleState!.isGameOver) {
          this.endBattle();
          return;
        }

        this.battleState = this.battleService.nextTurn(this.battleState);

        setTimeout(() => {
          if (this.battleState) {
            this.battleState = this.battleService.resetSprites(this.battleState);
          }
        }, 1500);
      }
      this.isProcessingTurn = false;
    }, 2000);
  }

  endBattle() {
    if (!this.battleState) return;

    const score = this.battleService.calculateScore({
      winner: this.battleState.winner!,
      turnsUsed: this.battleState.turnNumber,
      playerHealthRemaining: this.battleState.player.currentHealth,
      enemyType: this.battleState.enemy.type
    });

    this.battleResult = {
      winner: this.battleState.winner!,
      turnsUsed: this.battleState.turnNumber,
      playerHealthRemaining: this.battleState.player.currentHealth,
      points: score,
      enemy: this.battleState.enemy.name
    };

    if (this.battleResult.winner === 'player') {
      this.saveToRanking();
    }

    this.gameState = 'result';
    this.isProcessingTurn = false;
  }

  saveToRanking() {
    if (!this.battleResult) return;

    const rankingData = {
      playerName: this.playerName,
      points: this.battleResult.points,
      enemy: this.battleResult.enemy,
      turnsUsed: this.battleResult.turnsUsed,
      healthRemaining: this.battleResult.playerHealthRemaining
    };

    this.gameService.saveRanking(rankingData).subscribe({
      next: (response) => {
        console.log('Score saved to ranking:', response);
      },
      error: (error) => {
        console.error('Error saving score:', error);
      }
    });
  }

  restartGame() {
    this.gameState = 'setup';
    this.battleState = null;
    this.battleResult = null;
    this.playerName = '';
    this.selectedEnemy = 'blue';
    this.isProcessingTurn = false;
    this.showLog = true;
  }

  toggleLog() {
    this.showLog = !this.showLog;
  }

  minimizeLog() {
    this.showLog = false;
  }

  get playerHealthPercent(): number {
    if (!this.battleState) return 100;
    return Math.max(0, (this.battleState.player.currentHealth / this.battleState.player.maxHealth) * 100);
  }

  get enemyHealthPercent(): number {
    if (!this.battleState) return 100;
    return Math.max(0, (this.battleState.enemy.currentHealth / this.battleState.enemy.maxHealth) * 100);
  }

  get isSpecialAttackAvailable(): boolean {
    if (!this.battleState) return true;
    return this.battleState.player.specialAttackCooldown === 0;
  }

  getHealthBarClass(percent: number): string {
    if (percent > 50) return 'bg-success';
    if (percent > 20) return 'bg-warning';
    return 'bg-danger';
  }

  getPlayerSprite(): string {
    if (!this.battleState) return 'assets/images/mc_idle.png';

    switch (this.battleState.player.sprite.current) {
      case 'attack':
        return this.battleState.player.sprite.attack;
      case 'hurt':
        return this.battleState.player.sprite.hurt;
      default:
        return this.battleState.player.sprite.idle;
    }
  }

  getEnemySprite(): string {
    if (!this.battleState) return 'assets/images/blue_idle.png';

    switch (this.battleState.enemy.sprite.current) {
      case 'attack':
        return this.battleState.enemy.sprite.attack;
      case 'hurt':
        return this.battleState.enemy.sprite.hurt;
      default:
        return this.battleState.enemy.sprite.idle;
    }
  }

  showNumber(target: 'player' | 'enemy', value: number, type: 'damage' | 'heal') {
    const id = ++this.numberId;
    const number = { id, value, type, visible: true };

    if (target === 'player') {
      this.playerNumbers.push(number);
    } else {
      this.enemyNumbers.push(number);
    }

    setTimeout(() => {
      if (target === 'player') {
        this.playerNumbers = this.playerNumbers.filter(n => n.id !== id);
      } else {
        this.enemyNumbers = this.enemyNumbers.filter(n => n.id !== id);
      }
    }, 2000);
  }
}
