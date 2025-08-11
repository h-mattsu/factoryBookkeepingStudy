import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTabsModule } from '@angular/material/tabs';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatExpansionModule } from '@angular/material/expansion';

@Component({
  selector: 'app-learning-basics',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatTabsModule,
    MatIconModule,
    MatButtonModule,
    MatExpansionModule
  ],
  template: `
    <div class="learning-container">
      <h1>原価計算とは？工業簿記の基礎</h1>
      <p class="subtitle">工業簿記の基礎から実践まで、体系的に学習しましょう</p>

      <mat-tab-group>
        <!-- 原価計算とは -->
        <mat-tab label="原価計算とは">
          <div class="tab-content">
            <mat-card class="concept-card">
              <mat-card-header>
                <mat-card-title>原価計算とは</mat-card-title>
              </mat-card-header>
              <mat-card-content>
                <div class="concept-explanation">
                  <div class="definition">
                    <h3>定義</h3>
                    <p>
                      原価計算（げんかけいさん）とは、<strong>完成品を製造するのにいくら費やしたのかを計算する手続き</strong>のことをいいます。
                      原材料だけでなく、人件費や店舗の賃料、電気代などの費用も完成品の製造原価として計算します。
                    </p>
                  </div>
                  
                  <div class="example">
                    <h3>ラーメン屋の例</h3>
                    <div class="ramen-example">
                      <div class="cost-item">
                        <mat-icon>inventory</mat-icon>
                        <div>
                          <strong>材料費</strong>
                          <p>小麦粉、めんま、チャーシューなど</p>
                        </div>
                      </div>
                      <div class="cost-item">
                        <mat-icon>people</mat-icon>
                        <div>
                          <strong>労務費</strong>
                          <p>調理師、ホールスタッフの人件費</p>
                        </div>
                      </div>
                      <div class="cost-item">
                        <mat-icon>electric_bolt</mat-icon>
                        <div>
                          <strong>経費</strong>
                          <p>電気代、ガス代、店舗の賃料など</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </mat-card-content>
            </mat-card>
          </div>
        </mat-tab>

        <!-- 原価計算の目的 -->
        <mat-tab label="原価計算の目的">
          <div class="tab-content">
            <mat-card class="purpose-card">
              <mat-card-header>
                <mat-card-title>原価計算の5つの目的</mat-card-title>
              </mat-card-header>
              <mat-card-content>
                <div class="purposes">
                  <div class="purpose-item">
                    <mat-icon color="primary">description</mat-icon>
                    <div>
                      <h4>財務諸表の作成</h4>
                      <p>決算書作成のため、正確な原価を把握する</p>
                    </div>
                  </div>
                  <div class="purpose-item">
                    <mat-icon color="primary">attach_money</mat-icon>
                    <div>
                      <h4>販売価格の決定</h4>
                      <p>適切な利益を確保できる販売価格を設定する</p>
                    </div>
                  </div>
                  <div class="purpose-item">
                    <mat-icon color="primary">trending_down</mat-icon>
                    <div>
                      <h4>原価の管理</h4>
                      <p>無駄なコストを把握し、効率化を図る</p>
                    </div>
                  </div>
                  <div class="purpose-item">
                    <mat-icon color="primary">account_balance_wallet</mat-icon>
                    <div>
                      <h4>予算の編成・統制</h4>
                      <p>次期の予算作成と実績管理を行う</p>
                    </div>
                  </div>
                  <div class="purpose-item">
                    <mat-icon color="primary">business</mat-icon>
                    <div>
                      <h4>経営計画の策定</h4>
                      <p>中長期的な経営戦略を立案する</p>
                    </div>
                  </div>
                </div>

                <mat-expansion-panel class="purpose-details">
                  <mat-expansion-panel-header>
                    <mat-panel-title>外部目的と内部目的</mat-panel-title>
                  </mat-expansion-panel-header>
                  <div class="purpose-classification">
                    <div class="external-purpose">
                      <h4>外部目的</h4>
                      <p><strong>業績をステークホルダーに報告する</strong></p>
                      <ul>
                        <li>財務諸表の作成</li>
                        <li>投資家への情報開示</li>
                        <li>法的要件の充足</li>
                      </ul>
                    </div>
                    <div class="internal-purpose">
                      <h4>内部目的</h4>
                      <p><strong>経営戦略の策定のためにデータを利用する</strong></p>
                      <ul>
                        <li>販売価格の決定</li>
                        <li>原価の管理</li>
                        <li>予算の編成・統制</li>
                        <li>経営計画の策定</li>
                      </ul>
                    </div>
                  </div>
                </mat-expansion-panel>
              </mat-card-content>
            </mat-card>
          </div>
        </mat-tab>

        <!-- 原価の種類 -->
        <mat-tab label="原価の種類">
          <div class="tab-content">
            <mat-card class="cost-types-card">
              <mat-card-header>
                <mat-card-title>原価の3つの種類</mat-card-title>
              </mat-card-header>
              <mat-card-content>
                <div class="cost-types">
                  <div class="cost-type">
                    <div class="cost-type-header">
                      <mat-icon color="primary">inventory</mat-icon>
                      <h3>材料費</h3>
                    </div>
                    <div class="cost-type-content">
                      <p><strong>製品を製造するために消費した物品（材料）の消費額</strong></p>
                      <div class="examples">
                        <h4>ラーメン屋の例:</h4>
                        <ul>
                          <li>小麦粉（麺の材料）</li>
                          <li>めんま（トッピング）</li>
                          <li>チャーシュー（具材）</li>
                          <li>調味料（スープの材料）</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div class="cost-type">
                    <div class="cost-type-header">
                      <mat-icon color="accent">people</mat-icon>
                      <h3>労務費</h3>
                    </div>
                    <div class="cost-type-content">
                      <p><strong>製品を製造するために消費した労働力の消費額</strong></p>
                      <div class="examples">
                        <h4>ラーメン屋の例:</h4>
                        <ul>
                          <li>調理師の人件費</li>
                          <li>ホールスタッフの人件費</li>
                          <li>製造に関わる作業者の給与</li>
                          <li>社会保険料</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div class="cost-type">
                    <div class="cost-type-header">
                      <mat-icon color="warn">account_balance</mat-icon>
                      <h3>経費</h3>
                    </div>
                    <div class="cost-type-content">
                      <p><strong>製造原価のうち、材料費と労務費以外のもの</strong></p>
                      <div class="examples">
                        <h4>ラーメン屋の例:</h4>
                        <ul>
                          <li>電気代・ガス代</li>
                          <li>店舗の賃料</li>
                          <li>保険料</li>
                          <li>減価償却費</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </mat-card-content>
            </mat-card>
          </div>
        </mat-tab>

        <!-- 原価計算の種類 -->
        <mat-tab label="計算方法の種類">
          <div class="tab-content">
            <mat-card class="calculation-methods-card">
              <mat-card-header>
                <mat-card-title>原価計算の3つの手法</mat-card-title>
              </mat-card-header>
              <mat-card-content>
                <div class="calculation-methods">
                  <div class="method">
                    <div class="method-header">
                      <mat-icon color="primary">fact_check</mat-icon>
                      <h3>実際原価計算</h3>
                      <span class="method-alias">（全部原価計算）</span>
                    </div>
                    <div class="method-content">
                      <p><strong>商品を製造する際に実際にかかった原価を求める手法</strong></p>
                      <div class="method-details">
                        <h4>特徴:</h4>
                        <ul>
                          <li>実際に発生した原価を正確に把握</li>
                          <li>外部公表用の財務諸表作成に使用</li>
                          <li>法的要件を満たす</li>
                        </ul>
                        <h4>ラーメン屋での活用:</h4>
                        <p>ラーメンを作るのに実際にかかった材料費、人件費、経費の総額を計算</p>
                      </div>
                    </div>
                  </div>

                  <div class="method">
                    <div class="method-header">
                      <mat-icon color="accent">rule</mat-icon>
                      <h3>標準原価計算</h3>
                    </div>
                    <div class="method-content">
                      <p><strong>不要・非効率な原価を削減し、利益を高める手法</strong></p>
                      <div class="method-details">
                        <h4>特徴:</h4>
                        <ul>
                          <li>理想的な原価（標準原価）を設定</li>
                          <li>実際原価との差異を分析</li>
                          <li>原価管理・改善に活用</li>
                        </ul>
                        <h4>ラーメン屋での活用:</h4>
                        <p>材料の無駄遣い削減、調理作業の効率化により、理想的な原価を算出し、実際と比較して改善点を発見</p>
                      </div>
                    </div>
                  </div>

                  <div class="method">
                    <div class="method-header">
                      <mat-icon color="warn">trending_up</mat-icon>
                      <h3>直接原価計算</h3>
                    </div>
                    <div class="method-content">
                      <p><strong>目標利益を達成するための利益計画を策定する手法</strong></p>
                      <div class="method-details">
                        <h4>特徴:</h4>
                        <ul>
                          <li>変動費と固定費を分離</li>
                          <li>損益分岐点の計算</li>
                          <li>利益計画の策定支援</li>
                        </ul>
                        <h4>ラーメン屋での活用:</h4>
                        <p>ラーメンを何杯販売すれば目標利益を達成できるかをシミュレーション</p>
                      </div>
                    </div>
                  </div>
                </div>
              </mat-card-content>
            </mat-card>
          </div>
        </mat-tab>
      </mat-tab-group>

      <!-- 実践へのリンク -->
      <mat-card class="practice-card">
        <mat-card-header>
          <mat-card-title>実践してみましょう</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <p>基礎知識を学んだら、実際に原価計算を行ってみましょう。</p>
          <div class="practice-buttons">
            <button mat-raised-button color="primary" routerLink="/materials">
              <mat-icon>inventory</mat-icon>
              材料費を登録する
            </button>
            <button mat-raised-button color="accent" routerLink="/calculations">
              <mat-icon>calculate</mat-icon>
              原価計算書を作成する
            </button>
            <button mat-raised-button routerLink="/dashboard">
              <mat-icon>dashboard</mat-icon>
              ダッシュボードに戻る
            </button>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .learning-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
    }

    .subtitle {
      color: #666;
      font-size: 16px;
      margin-bottom: 24px;
    }

    .tab-content {
      padding: 20px 0;
    }

    .concept-explanation {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }

    .definition, .example {
      padding: 16px;
      background-color: #f9f9f9;
      border-radius: 8px;
    }

    .ramen-example {
      display: flex;
      flex-direction: column;
      gap: 16px;
      margin-top: 16px;
    }

    .cost-item {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding: 12px;
      background-color: white;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .purposes {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .purpose-item {
      display: flex;
      align-items: flex-start;
      gap: 16px;
      padding: 16px;
      border: 1px solid #e0e0e0;
      border-radius: 8px;
    }

    .purpose-classification {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 24px;
      margin-top: 16px;
    }

    .external-purpose, .internal-purpose {
      padding: 16px;
      border-radius: 8px;
    }

    .external-purpose {
      background-color: #e3f2fd;
    }

    .internal-purpose {
      background-color: #f3e5f5;
    }

    .cost-types {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }

    .cost-type {
      border: 1px solid #e0e0e0;
      border-radius: 8px;
      overflow: hidden;
    }

    .cost-type-header {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 16px;
      background-color: #f5f5f5;
    }

    .cost-type-content {
      padding: 16px;
    }

    .examples {
      margin-top: 16px;
      padding: 12px;
      background-color: #f9f9f9;
      border-radius: 4px;
    }

    .calculation-methods {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }

    .method {
      border: 1px solid #e0e0e0;
      border-radius: 8px;
      overflow: hidden;
    }

    .method-header {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 16px;
      background-color: #f5f5f5;
    }

    .method-alias {
      font-size: 14px;
      color: #666;
    }

    .method-content {
      padding: 16px;
    }

    .method-details {
      margin-top: 16px;
    }

    .practice-card {
      margin-top: 32px;
    }

    .practice-buttons {
      display: flex;
      gap: 16px;
      flex-wrap: wrap;
    }

    .practice-buttons button {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    @media (max-width: 768px) {
      .purpose-classification {
        grid-template-columns: 1fr;
      }
      
      .practice-buttons {
        flex-direction: column;
      }
    }
  `]
})
export class LearningBasicsComponent {
}
