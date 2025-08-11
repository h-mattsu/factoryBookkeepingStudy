---
applyTo: 'frontend/**'
---

# フロントエンド開発指示書 - Angular

## 技術スタック

### 基盤技術
- **Angular 17+** (最新安定版)
- **TypeScript 5.0+**
- **Angular CLI** (プロジェクト管理・ビルドツール)
- **RxJS** (リアクティブプログラミング)

### UI/UX フレームワーク
- **Angular Material** (メインUIコンポーネント)
- **Flex Layout** または **Angular CDK Layout** (レスポンシブデザイン)
- **PrimeNG** (補完的なリッチコンポーネント)

### データビジュアライゼーション
- **Chart.js** + **ng2-charts** (グラフ・チャート表示)
- **D3.js** (高度なデータビジュアライゼーション)
- **Angular Google Charts** (Google Charts統合)

### 状態管理
- **NgRx** (大規模アプリケーション用状態管理)
- **Angular Services** + **BehaviorSubject** (小中規模用)

### HTTP通信・API
- **Angular HttpClient** (HTTP通信)
- **Interceptors** (認証・エラーハンドリング)
- **Angular環境設定** (development/production環境分離)

### フォーム処理
- **Reactive Forms** (フォームバリデーション)
- **Angular Validators** (カスタムバリデーション)

### テスト
- **Jasmine** + **Karma** (ユニットテスト)
- **Protractor** または **Cypress** (E2Eテスト)
- **Angular Testing Utilities** (コンポーネントテスト)

## アーキテクチャ設計

### ディレクトリ構造
```
frontend/
├── app/
│   ├── core/                 # シングルトンサービス、ガード等
│   │   ├── guards/
│   │   ├── interceptors/
│   │   ├── services/
│   │   └── models/
│   ├── shared/               # 共有コンポーネント、ディレクティブ
│   │   ├── components/
│   │   ├── directives/
│   │   ├── pipes/
│   │   └── validators/
│   ├── features/             # 機能別モジュール
│   │   ├── material-cost/    # 材料費管理
│   │   ├── labor-cost/       # 労務費管理
│   │   ├── overhead-cost/    # 製造間接費管理
│   │   ├── cost-calculation/ # 原価計算
│   │   ├── reports/          # レポート機能
│   │   ├── analytics/        # 分析機能
│   │   └── learning/         # 学習支援機能
│   ├── layout/               # レイアウトコンポーネント
│   │   ├── header/
│   │   ├── sidebar/
│   │   └── footer/
│   └── auth/                 # 認証関連
├── assets/                   # 静的リソース
├── environments/             # 環境設定
└── styles/                   # グローバルスタイル
```

### モジュール設計
- **CoreModule** - アプリケーション全体で使用するシングルトンサービス
- **SharedModule** - 複数の機能モジュールで共有するコンポーネント
- **Feature Modules** - 各機能領域の独立したモジュール
- **Lazy Loading** - 必要に応じてモジュールを遅延読み込み

## コンポーネント設計指針

### 原価計算特化コンポーネント

#### 1. 材料費管理コンポーネント
```typescript
@Component({
  selector: 'app-material-cost-manager',
  templateUrl: './material-cost-manager.component.html'
})
export class MaterialCostManagerComponent {
  // 材料購入入力フォーム
  // 在庫一覧表示
  // 払出し記録
  // 先入先出法/後入先出法/平均法切り替え
}
```

#### 2. 労務費管理コンポーネント
```typescript
@Component({
  selector: 'app-labor-cost-manager',
  templateUrl: './labor-cost-manager.component.html'
})
export class LaborCostManagerComponent {
  // 作業時間入力
  // 賃金計算
  // 直接労務費・間接労務費分類
  // 部門別配賦計算
}
```

#### 3. 原価計算表示コンポーネント
```typescript
@Component({
  selector: 'app-cost-calculation-sheet',
  templateUrl: './cost-calculation-sheet.component.html'
})
export class CostCalculationSheetComponent {
  // 個別原価計算書
  // 総合原価計算書
  // 製造原価報告書
  // 動的計算・リアルタイム更新
}
```

### データモデル定義

#### 原価計算用インターフェース
```typescript
// 材料費
export interface Material {
  id: string;
  name: string;
  unit: string;
  unitPrice: number;
  quantity: number;
  totalAmount: number;
  purchaseDate: Date;
}

// 労務費
export interface Labor {
  id: string;
  employeeId: string;
  workHours: number;
  hourlyRate: number;
  department: string;
  isDirectLabor: boolean;
  workDate: Date;
}

// 製造間接費
export interface OverheadCost {
  id: string;
  category: string;
  amount: number;
  allocationBase: string;
  department: string;
  period: Date;
}

// 原価計算書
export interface CostCalculationSheet {
  id: string;
  productId: string;
  materialCosts: Material[];
  laborCosts: Labor[];
  overheadCosts: OverheadCost[];
  totalCost: number;
  calculationMethod: 'individual' | 'process' | 'standard';
}
```

## UI/UX要件

### デザインシステム
- **Material Design 3** ベースの統一デザイン
- **アクセシビリティ** - WCAG 2.1 AA準拠
- **レスポンシブデザイン** - モバイル・タブレット・デスクトップ対応
- **ダークモード対応**

### 原価計算特有のUI要素
1. **計算表テーブル** - 編集可能・計算自動更新
2. **原価フローチャート** - 視覚的な原価の流れ表示
3. **差異分析グラフ** - 予実績比較の視覚化
4. **ドリルダウン機能** - 詳細データへの段階的アクセス

### データ入力支援
- **フォームバリデーション** - リアルタイム入力チェック
- **オートコンプリート** - 過去データからの候補表示
- **計算式表示** - 計算過程の透明性確保
- **エラーハンドリング** - ユーザーフレンドリーなエラー表示

## パフォーマンス最適化

### Angular特有の最適化
- **OnPush変更検知戦略** - 不要な変更検知を削減
- **TrackBy関数** - ngForの最適化
- **Lazy Loading** - 機能モジュールの遅延読み込み
- **Tree Shaking** - 未使用コードの除去

### 大量データ処理
- **仮想スクロール** - 大量リスト表示の最適化
- **ページネーション** - データ分割表示
- **キャッシュ戦略** - 計算結果のキャッシュ
- **Web Workers** - 重い計算処理の分離

## セキュリティ要件

### Angular セキュリティ
- **CSRF保護** - Angular内蔵保護機能
- **XSS対策** - テンプレートサニタイゼーション
- **認証ガード** - ルート保護
- **JWT処理** - セキュアなトークン管理

### データ保護
- **入力検証** - フロントエンド側バリデーション
- **機密データ暗号化** - 重要データの暗号化表示
- **監査ログ** - ユーザー操作の記録

## 開発・ビルド設定

### 開発環境
```typescript
// environment.ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api',
  enableDebugInfo: true,
  logLevel: 'debug'
};
```

### 本番環境
```typescript
// environment.prod.ts
export const environment = {
  production: true,
  apiUrl: 'https://api.factory-bookkeeping.com',
  enableDebugInfo: false,
  logLevel: 'error'
};
```

### ビルド最適化
- **AOTコンパイル** - 本番ビルドでの事前コンパイル
- **バンドル最適化** - ファイルサイズの最小化
- **Service Worker** - オフライン対応・キャッシュ戦略

## テスト戦略

### ユニットテスト
- **コンポーネントテスト** - 各UIコンポーネントの動作確認
- **サービステスト** - ビジネスロジックの検証
- **パイプテスト** - データ変換処理の確認

### 統合テスト
- **E2Eテスト** - ユーザーシナリオの自動テスト
- **原価計算ワークフローテスト** - 計算プロセスの検証

## 学習支援機能

### インタラクティブ要素
- **ツールチップ** - 簿記用語の説明
- **ガイドツアー** - 機能説明の段階的案内
- **計算過程表示** - 原価計算の詳細ステップ表示
- **練習問題モード** - 学習者向け問題演習

この指示書に従って、工場簿記の原価計算学習に最適化されたAngularアプリケーションを開発してください。
