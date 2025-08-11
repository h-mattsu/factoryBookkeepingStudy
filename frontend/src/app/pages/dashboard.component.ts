import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatGridListModule,
    MatIconModule,
    MatButtonModule
  ],
  template: `
    <div class="dashboard-container">
      <h1>工場簿記システム ダッシュボード</h1>
      
      <mat-grid-list cols="4" rowHeight="180px" gutterSize="16px">
        <!-- KPI Cards -->
        <mat-grid-tile colspan="1">
          <mat-card class="kpi-card">
            <mat-card-header>
              <mat-icon>inventory</mat-icon>
              <mat-card-title>材料費</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div class="kpi-value">¥{{totalMaterialCost | number}}</div>
              <div class="kpi-label">今月の合計</div>
            </mat-card-content>
          </mat-card>
        </mat-grid-tile>

        <mat-grid-tile colspan="1">
          <mat-card class="kpi-card">
            <mat-card-header>
              <mat-icon>people</mat-icon>
              <mat-card-title>労務費</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div class="kpi-value">¥{{totalLaborCost | number}}</div>
              <div class="kpi-label">今月の合計</div>
            </mat-card-content>
          </mat-card>
        </mat-grid-tile>

        <mat-grid-tile colspan="1">
          <mat-card class="kpi-card">
            <mat-card-header>
              <mat-icon>account_balance</mat-icon>
              <mat-card-title>製造間接費</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div class="kpi-value">¥{{totalOverheadCost | number}}</div>
              <div class="kpi-label">今月の合計</div>
            </mat-card-content>
          </mat-card>
        </mat-grid-tile>

        <mat-grid-tile colspan="1">
          <mat-card class="kpi-card">
            <mat-card-header>
              <mat-icon>calculate</mat-icon>
              <mat-card-title>総原価</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div class="kpi-value">¥{{totalCost | number}}</div>
              <div class="kpi-label">今月の合計</div>
            </mat-card-content>
          </mat-card>
        </mat-grid-tile>

        <!-- Recent Activities -->
        <mat-grid-tile colspan="2" rowspan="2">
          <mat-card class="recent-activities">
            <mat-card-header>
              <mat-card-title>最近の原価計算</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div class="activity-list">
                <div class="activity-item" *ngFor="let activity of recentActivities">
                  <div class="activity-icon">
                    <mat-icon>{{activity.icon}}</mat-icon>
                  </div>
                  <div class="activity-details">
                    <div class="activity-title">{{activity.title}}</div>
                    <div class="activity-date">{{activity.date | date}}</div>
                  </div>
                  <div class="activity-amount">¥{{activity.amount | number}}</div>
                </div>
              </div>
            </mat-card-content>
          </mat-card>
        </mat-grid-tile>

        <!-- Quick Actions -->
        <mat-grid-tile colspan="2" rowspan="2">
          <mat-card class="quick-actions">
            <mat-card-header>
              <mat-card-title>クイックアクション</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div class="action-grid">
                <button mat-raised-button color="primary" routerLink="/calculations">
                  <mat-icon>add</mat-icon>
                  原価計算書作成
                </button>
                <button mat-raised-button color="accent" routerLink="/materials">
                  <mat-icon>inventory</mat-icon>
                  材料費登録
                </button>
                <button mat-raised-button routerLink="/labors">
                  <mat-icon>people</mat-icon>
                  労務費登録
                </button>
                <button mat-raised-button routerLink="/overheads">
                  <mat-icon>account_balance</mat-icon>
                  間接費登録
                </button>
                <button mat-raised-button routerLink="/reports/summary">
                  <mat-icon>assessment</mat-icon>
                  レポート作成
                </button>
                <button mat-raised-button routerLink="/learning/basics">
                  <mat-icon>school</mat-icon>
                  基礎学習
                </button>
              </div>
            </mat-card-content>
          </mat-card>
        </mat-grid-tile>
      </mat-grid-list>

      <!-- System Information -->
      <mat-card class="system-info" *ngIf="systemInfo">
        <mat-card-header>
          <mat-card-title>システム情報</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <div class="system-details">
            <div><strong>サービス名:</strong> {{systemInfo.service}}</div>
            <div><strong>バージョン:</strong> {{systemInfo.version}}</div>
            <div><strong>説明:</strong> {{systemInfo.description}}</div>
            <div><strong>主要機能:</strong></div>
            <ul>
              <li *ngFor="let feature of systemInfo.features">{{feature}}</li>
            </ul>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .dashboard-container {
      padding: 20px;
    }

    .kpi-card {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    .kpi-card mat-card-header {
      display: flex;
      align-items: center;
      margin-bottom: 16px;
    }

    .kpi-card mat-icon {
      margin-right: 8px;
      font-size: 24px;
      width: 24px;
      height: 24px;
    }

    .kpi-value {
      font-size: 24px;
      font-weight: bold;
      color: #1976d2;
    }

    .kpi-label {
      font-size: 12px;
      color: #666;
      margin-top: 4px;
    }

    .recent-activities,
    .quick-actions {
      width: 100%;
      height: 100%;
    }

    .activity-list {
      max-height: 300px;
      overflow-y: auto;
    }

    .activity-item {
      display: flex;
      align-items: center;
      padding: 12px 0;
      border-bottom: 1px solid #eee;
    }

    .activity-icon {
      margin-right: 12px;
    }

    .activity-details {
      flex: 1;
    }

    .activity-title {
      font-weight: 500;
    }

    .activity-date {
      font-size: 12px;
      color: #666;
    }

    .activity-amount {
      font-weight: bold;
      color: #1976d2;
    }

    .action-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
    }

    .action-grid button {
      height: 60px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }

    .action-grid button mat-icon {
      margin-bottom: 4px;
    }

    .system-info {
      margin-top: 20px;
    }

    .system-details div {
      margin-bottom: 8px;
    }

    .system-details ul {
      margin: 8px 0;
      padding-left: 20px;
    }
  `]
})
export class DashboardComponent implements OnInit {
  totalMaterialCost = 0;
  totalLaborCost = 0;
  totalOverheadCost = 0;
  totalCost = 0;
  
  recentActivities = [
    {
      icon: 'assignment',
      title: 'ラーメン製品の原価計算',
      date: new Date(),
      amount: 150000
    },
    {
      icon: 'inventory',
      title: '小麦粉材料費登録',
      date: new Date(Date.now() - 86400000),
      amount: 50000
    },
    {
      icon: 'people',
      title: '製造部労務費更新',
      date: new Date(Date.now() - 172800000),
      amount: 80000
    }
  ];
  
  systemInfo: any;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadSystemInfo();
    this.calculateTotalCosts();
  }

  loadSystemInfo(): void {
    this.apiService.getSystemInfo().subscribe({
      next: (data) => {
        this.systemInfo = data;
      },
      error: (error) => {
        console.error('システム情報の取得に失敗しました:', error);
      }
    });
  }

  calculateTotalCosts(): void {
    // TODO: 実際のAPIから原価データを取得して計算
    // 現在はサンプルデータ
    this.totalMaterialCost = 250000;
    this.totalLaborCost = 180000;
    this.totalOverheadCost = 120000;
    this.totalCost = this.totalMaterialCost + this.totalLaborCost + this.totalOverheadCost;
  }
}
