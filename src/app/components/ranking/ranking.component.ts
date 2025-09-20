import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { GameService } from '../../services/game.service';
import { RankingEntry } from '../../models/game.models';

@Component({
  selector: 'app-ranking',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './ranking.component.html',
  styleUrls: ['./ranking.component.scss']
})
export class RankingComponent implements OnInit {
  rankingEntries: RankingEntry[] = [];
  loading: boolean = true;
  error: string = '';

  constructor(private gameService: GameService) {}

  ngOnInit() {
    this.loadRanking();
  }

  loadRanking() {
    this.loading = true;
    this.error = '';

    this.gameService.getRanking().subscribe({
      next: (data) => {
        this.rankingEntries = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading ranking:', error);
        this.error = 'Não foi possível carregar o ranking.';
        this.loading = false;
      }
    });
  }

  getRankBadgeClass(position: number): string {
    switch (position) {
      case 0: return 'bg-warning text-dark';
      case 1: return 'bg-secondary';
      case 2: return 'bg-warning';
      default: return 'bg-light text-dark';
    }
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}
