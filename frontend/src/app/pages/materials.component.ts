import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { ApiService } from '../services/api.service';
import { Material, MaterialRequest } from '../models/material.model';

@Component({
  selector: 'app-materials',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatSelectModule,
    MatDialogModule,
    MatSnackBarModule
  ],
  template: `
    <div class="materials-container">
      <div class="header">
        <h1>材料費管理</h1>
        <button mat-raised-button color="primary" (click)="showAddForm = !showAddForm">
          <mat-icon>add</mat-icon>
          材料費追加
        </button>
      </div>

      <!-- 材料費追加フォーム -->
      <mat-card *ngIf="showAddForm" class="add-form-card">
        <mat-card-header>
          <mat-card-title>材料費登録</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <form [formGroup]="materialForm" (ngSubmit)="onSubmit()" class="material-form">
            <div class="form-row">
              <mat-form-field appearance="outline">
                <mat-label>材料名</mat-label>
                <input matInput formControlName="name" placeholder="例: 小麦粉">
                <mat-error *ngIf="materialForm.get('name')?.errors?.['required']">
                  材料名は必須です
                </mat-error>
              </mat-form-field>

              <mat-form-field appearance="outline">
                <mat-label>材料タイプ</mat-label>
                <mat-select formControlName="type">
                  <mat-option value="raw_material">原材料</mat-option>
                  <mat-option value="packaging">包装材</mat-option>
                  <mat-option value="consumable">消耗品</mat-option>
                </mat-select>
                <mat-error *ngIf="materialForm.get('type')?.errors?.['required']">
                  材料タイプは必須です
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-row">
              <mat-form-field appearance="outline">
                <mat-label>数量</mat-label>
                <input matInput type="number" formControlName="quantity" placeholder="例: 100">
                <mat-error *ngIf="materialForm.get('quantity')?.errors?.['required']">
                  数量は必須です
                </mat-error>
                <mat-error *ngIf="materialForm.get('quantity')?.errors?.['min']">
                  数量は0より大きい値を入力してください
                </mat-error>
              </mat-form-field>

              <mat-form-field appearance="outline">
                <mat-label>単価</mat-label>
                <input matInput type="number" formControlName="unit_price" placeholder="例: 200">
                <span matPrefix>¥&nbsp;</span>
                <mat-error *ngIf="materialForm.get('unit_price')?.errors?.['required']">
                  単価は必須です
                </mat-error>
                <mat-error *ngIf="materialForm.get('unit_price')?.errors?.['min']">
                  単価は0より大きい値を入力してください
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-row">
              <mat-form-field appearance="outline">
                <mat-label>部門</mat-label>
                <mat-select formControlName="department">
                  <mat-option value="manufacturing">製造部</mat-option>
                  <mat-option value="packaging">包装部</mat-option>
                  <mat-option value="quality">品質管理部</mat-option>
                </mat-select>
                <mat-error *ngIf="materialForm.get('department')?.errors?.['required']">
                  部門は必須です
                </mat-error>
              </mat-form-field>

              <mat-form-field appearance="outline">
                <mat-label>製品ID</mat-label>
                <input matInput formControlName="product_id" placeholder="例: PROD-001">
                <mat-error *ngIf="materialForm.get('product_id')?.errors?.['required']">
                  製品IDは必須です
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-actions">
              <button mat-button type="button" (click)="resetForm()">リセット</button>
              <button mat-raised-button color="primary" type="submit" [disabled]="materialForm.invalid">
                登録
              </button>
            </div>
          </form>
        </mat-card-content>
      </mat-card>

      <!-- 材料費一覧 -->
      <mat-card class="materials-list-card">
        <mat-card-header>
          <mat-card-title>材料費一覧</mat-card-title>
          <div class="header-actions">
            <mat-form-field appearance="outline" class="search-field">
              <mat-label>検索</mat-label>
              <input matInput (keyup)="applyFilter($event)" placeholder="材料名で検索">
              <mat-icon matSuffix>search</mat-icon>
            </mat-form-field>
          </div>
        </mat-card-header>
        <mat-card-content>
          <div class="table-container">
            <table mat-table [dataSource]="materials" class="materials-table">
              <!-- 材料名列 -->
              <ng-container matColumnDef="name">
                <th mat-header-cell *matHeaderCellDef>材料名</th>
                <td mat-cell *matCellDef="let material">{{material.name}}</td>
              </ng-container>

              <!-- タイプ列 -->
              <ng-container matColumnDef="type">
                <th mat-header-cell *matHeaderCellDef>タイプ</th>
                <td mat-cell *matCellDef="let material">
                  <span class="type-badge" [ngClass]="getTypeBadgeClass(material.type)">
                    {{getTypeLabel(material.type)}}
                  </span>
                </td>
              </ng-container>

              <!-- 数量列 -->
              <ng-container matColumnDef="quantity">
                <th mat-header-cell *matHeaderCellDef>数量</th>
                <td mat-cell *matCellDef="let material">{{material.quantity | number}}</td>
              </ng-container>

              <!-- 単価列 -->
              <ng-container matColumnDef="unit_price">
                <th mat-header-cell *matHeaderCellDef>単価</th>
                <td mat-cell *matCellDef="let material">¥{{material.unit_price | number}}</td>
              </ng-container>

              <!-- 合計額列 -->
              <ng-container matColumnDef="total_amount">
                <th mat-header-cell *matHeaderCellDef>合計額</th>
                <td mat-cell *matCellDef="let material" class="total-amount">
                  ¥{{(material.quantity * material.unit_price) | number}}
                </td>
              </ng-container>

              <!-- 部門列 -->
              <ng-container matColumnDef="department">
                <th mat-header-cell *matHeaderCellDef>部門</th>
                <td mat-cell *matCellDef="let material">{{getDepartmentLabel(material.department)}}</td>
              </ng-container>

              <!-- 製品ID列 -->
              <ng-container matColumnDef="product_id">
                <th mat-header-cell *matHeaderCellDef>製品ID</th>
                <td mat-cell *matCellDef="let material">{{material.product_id}}</td>
              </ng-container>

              <!-- アクション列 -->
              <ng-container matColumnDef="actions">
                <th mat-header-cell *matHeaderCellDef>アクション</th>
                <td mat-cell *matCellDef="let material">
                  <button mat-icon-button color="primary" (click)="editMaterial(material)">
                    <mat-icon>edit</mat-icon>
                  </button>
                  <button mat-icon-button color="warn" (click)="deleteMaterial(material)">
                    <mat-icon>delete</mat-icon>
                  </button>
                </td>
              </ng-container>

              <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
              <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
            </table>
          </div>

          <div *ngIf="materials.length === 0" class="no-data">
            <mat-icon>inventory</mat-icon>
            <p>材料費データがありません</p>
            <p>上の「材料費追加」ボタンから新しい材料費を登録してください</p>
          </div>
        </mat-card-content>
      </mat-card>

      <!-- サマリーカード -->
      <mat-card class="summary-card">
        <mat-card-header>
          <mat-card-title>材料費サマリー</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <div class="summary-grid">
            <div class="summary-item">
              <div class="summary-label">総材料数</div>
              <div class="summary-value">{{materials.length}}件</div>
            </div>
            <div class="summary-item">
              <div class="summary-label">総合計額</div>
              <div class="summary-value">¥{{getTotalAmount() | number}}</div>
            </div>
            <div class="summary-item">
              <div class="summary-label">平均単価</div>
              <div class="summary-value">¥{{getAverageUnitPrice() | number}}</div>
            </div>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .materials-container {
      padding: 20px;
      max-width: 1400px;
      margin: 0 auto;
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
    }

    .add-form-card {
      margin-bottom: 24px;
    }

    .material-form {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }

    .form-actions {
      display: flex;
      gap: 12px;
      justify-content: flex-end;
      margin-top: 16px;
    }

    .materials-list-card {
      margin-bottom: 24px;
    }

    .header-actions {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .search-field {
      width: 250px;
    }

    .table-container {
      overflow-x: auto;
    }

    .materials-table {
      width: 100%;
    }

    .type-badge {
      padding: 4px 8px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 500;
    }

    .type-badge.raw-material {
      background-color: #e3f2fd;
      color: #1976d2;
    }

    .type-badge.packaging {
      background-color: #f3e5f5;
      color: #7b1fa2;
    }

    .type-badge.consumable {
      background-color: #e8f5e8;
      color: #388e3c;
    }

    .total-amount {
      font-weight: 500;
      color: #1976d2;
    }

    .no-data {
      text-align: center;
      padding: 48px;
      color: #666;
    }

    .no-data mat-icon {
      font-size: 48px;
      width: 48px;
      height: 48px;
      margin-bottom: 16px;
    }

    .summary-card {
      margin-bottom: 24px;
    }

    .summary-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 24px;
    }

    .summary-item {
      text-align: center;
      padding: 16px;
      background-color: #f5f5f5;
      border-radius: 8px;
    }

    .summary-label {
      font-size: 14px;
      color: #666;
      margin-bottom: 8px;
    }

    .summary-value {
      font-size: 24px;
      font-weight: bold;
      color: #1976d2;
    }

    @media (max-width: 768px) {
      .form-row {
        grid-template-columns: 1fr;
      }
      
      .header {
        flex-direction: column;
        gap: 16px;
        align-items: stretch;
      }
      
      .search-field {
        width: 100%;
      }
    }
  `]
})
export class MaterialsComponent implements OnInit {
  materials: Material[] = [];
  displayedColumns: string[] = ['name', 'type', 'quantity', 'unit_price', 'total_amount', 'department', 'product_id', 'actions'];
  showAddForm = false;
  materialForm: FormGroup;

  constructor(
    private apiService: ApiService,
    private fb: FormBuilder,
    private snackBar: MatSnackBar
  ) {
    this.materialForm = this.fb.group({
      name: ['', Validators.required],
      type: ['', Validators.required],
      quantity: [0, [Validators.required, Validators.min(0.01)]],
      unit_price: [0, [Validators.required, Validators.min(0.01)]],
      department: ['', Validators.required],
      product_id: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadMaterials();
  }

  loadMaterials(): void {
    // TODO: 実際のAPIが実装されるまでサンプルデータを使用
    this.materials = [
      {
        id: 1,
        name: '小麦粉',
        type: 'raw_material',
        quantity: 100,
        unit_price: 200,
        department: 'manufacturing',
        product_id: 'RAMEN-001'
      },
      {
        id: 2,
        name: 'めんま',
        type: 'raw_material',
        quantity: 50,
        unit_price: 300,
        department: 'manufacturing',
        product_id: 'RAMEN-001'
      },
      {
        id: 3,
        name: '包装袋',
        type: 'packaging',
        quantity: 200,
        unit_price: 50,
        department: 'packaging',
        product_id: 'RAMEN-001'
      }
    ];
  }

  onSubmit(): void {
    if (this.materialForm.valid) {
      const materialRequest: MaterialRequest = this.materialForm.value;
      
      // TODO: 実際のAPI呼び出し
      console.log('材料費登録:', materialRequest);
      
      // サンプル登録処理
      const newMaterial: Material = {
        id: this.materials.length + 1,
        ...materialRequest
      };
      this.materials = [...this.materials, newMaterial];
      
      this.snackBar.open('材料費を登録しました', '閉じる', {
        duration: 3000
      });
      
      this.resetForm();
      this.showAddForm = false;
    }
  }

  resetForm(): void {
    this.materialForm.reset();
  }

  editMaterial(material: Material): void {
    this.materialForm.patchValue(material);
    this.showAddForm = true;
  }

  deleteMaterial(material: Material): void {
    if (confirm(`材料「${material.name}」を削除しますか？`)) {
      this.materials = this.materials.filter(m => m.id !== material.id);
      this.snackBar.open('材料費を削除しました', '閉じる', {
        duration: 3000
      });
    }
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    // TODO: フィルタリング実装
    console.log('Filter:', filterValue);
  }

  getTypeLabel(type: string): string {
    const labels: {[key: string]: string} = {
      'raw_material': '原材料',
      'packaging': '包装材',
      'consumable': '消耗品'
    };
    return labels[type] || type;
  }

  getTypeBadgeClass(type: string): string {
    return type.replace('_', '-');
  }

  getDepartmentLabel(department: string): string {
    const labels: {[key: string]: string} = {
      'manufacturing': '製造部',
      'packaging': '包装部',
      'quality': '品質管理部'
    };
    return labels[department] || department;
  }

  getTotalAmount(): number {
    return this.materials.reduce((sum, material) => 
      sum + (material.quantity * material.unit_price), 0);
  }

  getAverageUnitPrice(): number {
    if (this.materials.length === 0) return 0;
    const totalUnitPrice = this.materials.reduce((sum, material) => 
      sum + material.unit_price, 0);
    return totalUnitPrice / this.materials.length;
  }
}
