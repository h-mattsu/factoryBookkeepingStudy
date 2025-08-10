---
applyTo: 'backend/**'
---

# バックエンド開発指示書 - Go + Gin

## 技術スタック

### 基盤技術
- **Go 1.21+** (最新安定版)
- **Gin Web Framework** (高性能HTTPルーター)
- **GORM** (Go ORM - データベース操作)
- **Go Modules** (依存関係管理)

### データベース
- **PostgreSQL 15+** (メインデータベース)
- **Redis** (キャッシュ・セッション管理)
- **GORM** (Go ORM - データベース操作)
- **go-migrate** (データベースマイグレーション)

### 認証・セキュリティ
- **Auth0** (認証・認可プロバイダー)
- **Auth0 Go SDK** (Auth0統合)
- **CORS middleware** (クロスオリジン対応)
- **Rate Limiting** (API レート制限)

### 設定管理・環境
- **godotenv** (環境変数管理 - .env ファイル)
- **logrus** または **zap** (構造化ログ)

### テスト・品質管理
- **testify** (テストフレームワーク)
- **GoMock** (モック生成)
- **golangci-lint** (静的解析)

### ドキュメント・API仕様
- **Swagger/OpenAPI 3.0** (API文書自動生成)
- **gin-swagger** (Swagger統合)

## アーキテクチャ設計

### オニオンアーキテクチャ（Clean Architecture）
- **Domain Layer** - ビジネスエンティティとビジネスルール
- **Application Layer** - アプリケーションサービスとユースケース
- **Infrastructure Layer** - データベース、外部API、Auth0など
- **Presentation Layer** - HTTPハンドラー、レスポンス形式

### ディレクトリ構造
```
backend/
├── main.go                   # エントリーポイント
├── domain/                   # ドメイン層
│   ├── entities/             # エンティティ
│   │   ├── material.go
│   │   ├── labor.go
│   │   ├── overhead.go
│   │   └── cost_calculation.go
│   └── repositories/         # リポジトリインターフェース
│       ├── material_repository.go
│       ├── labor_repository.go
│       ├── overhead_repository.go
│       └── cost_calculation_repository.go
├── application/              # アプリケーション層
│   └── usecases/             # ユースケース
│       ├── material_usecase.go
│       ├── labor_usecase.go
│       ├── overhead_usecase.go
│       └── cost_calculation_usecase.go
├── infrastructure/           # インフラ層
│   ├── database/             # データベース関連
│   │   ├── gorm/             # GORM実装
│   │   │   ├── material_repository.go
│   │   │   ├── labor_repository.go
│   │   │   ├── overhead_repository.go
│   │   │   └── cost_calculation_repository.go
│   │   ├── migrations/       # go-migrate マイグレーション
│   │   └── connection.go
│   ├── auth/                 # Auth0関連
│   │   ├── auth0_client.go
│   │   └── middleware.go
│   ├── cache/                # Redis関連
│   │   └── redis_client.go
│   └── config/               # 設定管理
│       └── config.go
├── presentation/             # プレゼンテーション層
│   ├── handlers/             # HTTPハンドラー
│   │   ├── material_handler.go
│   │   ├── labor_handler.go
│   │   ├── overhead_handler.go
│   │   └── cost_calculation_handler.go
│   ├── middleware/           # ミドルウェア
│   │   ├── auth.go
│   │   ├── cors.go
│   │   ├── logging.go
│   │   └── rate_limit.go
│   ├── routes/               # ルーティング
│   │   └── routes.go
│   └── dto/                  # データ転送オブジェクト
├── scripts/                  # スクリプト
│   ├── migrate.sh            # マイグレーション管理
│   └── dev.sh                # 開発環境起動
├── .env.example              # 環境変数テンプレート
├── .env                      # 環境変数（Git除外）
└── go.mod                    # Go Modules
```

## データモデル設計

### ドメインエンティティ設計

#### 材料費エンティティ
```go
// internal/domain/entities/material.go
package entities

import (
    "time"
    "gorm.io/gorm"
)

type Material struct {
    ID           uint           `gorm:"primaryKey" json:"id"`
    Name         string         `gorm:"not null;size:255" json:"name"`
    Unit         string         `gorm:"not null;size:50" json:"unit"`
    UnitPrice    float64        `gorm:"not null;type:decimal(10,2)" json:"unit_price"`
    Quantity     float64        `gorm:"not null;type:decimal(10,3)" json:"quantity"`
    PurchaseDate time.Time      `gorm:"not null" json:"purchase_date"`
    Department   string         `gorm:"size:100" json:"department"`
    CreatedAt    time.Time      `json:"created_at"`
    UpdatedAt    time.Time      `json:"updated_at"`
    DeletedAt    gorm.DeletedAt `gorm:"index" json:"-"`
}

// ビジネスルール
func (m *Material) CalculateTotalAmount() float64 {
    return m.UnitPrice * m.Quantity
}

func (m *Material) IsValidForCalculation() bool {
    return m.UnitPrice > 0 && m.Quantity > 0
}
```

#### 労務費エンティティ
```go
// internal/domain/entities/labor.go
package entities

import (
    "time"
    "gorm.io/gorm"
)

type Labor struct {
    ID            uint           `gorm:"primaryKey" json:"id"`
    EmployeeID    string         `gorm:"not null;size:100" json:"employee_id"`
    EmployeeName  string         `gorm:"not null;size:255" json:"employee_name"`
    WorkHours     float64        `gorm:"not null;type:decimal(5,2)" json:"work_hours"`
    HourlyRate    float64        `gorm:"not null;type:decimal(8,2)" json:"hourly_rate"`
    Department    string         `gorm:"not null;size:100" json:"department"`
    IsDirectLabor bool           `gorm:"not null;default:true" json:"is_direct_labor"`
    WorkDate      time.Time      `gorm:"not null;type:date" json:"work_date"`
    CreatedAt     time.Time      `json:"created_at"`
    UpdatedAt     time.Time      `json:"updated_at"`
    DeletedAt     gorm.DeletedAt `gorm:"index" json:"-"`
}

func (l *Labor) CalculateTotalAmount() float64 {
    return l.WorkHours * l.HourlyRate
}

func (l *Labor) IsValidForCalculation() bool {
    return l.WorkHours > 0 && l.HourlyRate > 0
}
```

#### 製造間接費エンティティ
```go
// internal/domain/entities/overhead.go
package entities

import (
    "time"
    "gorm.io/gorm"
)

type OverheadCost struct {
    ID             uint           `gorm:"primaryKey" json:"id"`
    Category       string         `gorm:"not null;size:100" json:"category"`
    Amount         float64        `gorm:"not null;type:decimal(12,2)" json:"amount"`
    AllocationBase string         `gorm:"not null;size:100" json:"allocation_base"`
    Department     string         `gorm:"not null;size:100" json:"department"`
    Period         time.Time      `gorm:"not null;type:date" json:"period"`
    Description    string         `gorm:"type:text" json:"description"`
    CreatedAt      time.Time      `json:"created_at"`
    UpdatedAt      time.Time      `json:"updated_at"`
    DeletedAt      gorm.DeletedAt `gorm:"index" json:"-"`
}

func (o *OverheadCost) IsValidForCalculation() bool {
    return o.Amount > 0
}
```

#### 原価計算書エンティティ
```go
// internal/domain/entities/cost_calculation.go
package entities

import (
    "time"
    "gorm.io/gorm"
)

type CostCalculationSheet struct {
    ID                uint           `gorm:"primaryKey" json:"id"`
    ProductID         string         `gorm:"not null;size:100" json:"product_id"`
    ProductName       string         `gorm:"not null;size:255" json:"product_name"`
    CalculationMethod string         `gorm:"not null;size:50" json:"calculation_method"`
    MaterialCosts     []Material     `gorm:"many2many:sheet_materials;" json:"material_costs"`
    LaborCosts        []Labor        `gorm:"many2many:sheet_labors;" json:"labor_costs"`
    OverheadCosts     []OverheadCost `gorm:"many2many:sheet_overheads;" json:"overhead_costs"`
    CalculatedAt      time.Time      `gorm:"not null" json:"calculated_at"`
    CreatedAt         time.Time      `json:"created_at"`
    UpdatedAt         time.Time      `json:"updated_at"`
    DeletedAt         gorm.DeletedAt `gorm:"index" json:"-"`
}

// 原価計算結果
type CostCalculationResult struct {
    TotalMaterialCost float64 `json:"total_material_cost"`
    TotalLaborCost    float64 `json:"total_labor_cost"`
    TotalOverheadCost float64 `json:"total_overhead_cost"`
    TotalCost         float64 `json:"total_cost"`
    UnitCost          float64 `json:"unit_cost"`
    Quantity          float64 `json:"quantity"`
}

func (s *CostCalculationSheet) CalculateTotalCosts() *CostCalculationResult {
    result := &CostCalculationResult{}
    
    // 材料費計算
    for _, material := range s.MaterialCosts {
        result.TotalMaterialCost += material.CalculateTotalAmount()
    }
    
    // 労務費計算
    for _, labor := range s.LaborCosts {
        result.TotalLaborCost += labor.CalculateTotalAmount()
    }
    
    // 間接費計算
    for _, overhead := range s.OverheadCosts {
        result.TotalOverheadCost += overhead.Amount
    }
    
    result.TotalCost = result.TotalMaterialCost + result.TotalLaborCost + result.TotalOverheadCost
    
    return result
}
```
```go
type Material struct {
    ID           uint      `gorm:"primaryKey" json:"id"`
    Name         string    `gorm:"not null" json:"name" validate:"required"`
    Unit         string    `gorm:"not null" json:"unit" validate:"required"`
    UnitPrice    float64   `gorm:"not null" json:"unit_price" validate:"required,gt=0"`
    Quantity     float64   `gorm:"not null" json:"quantity" validate:"required,gt=0"`
    TotalAmount  float64   `gorm:"-" json:"total_amount"` // 計算フィールド
    PurchaseDate time.Time `gorm:"not null" json:"purchase_date"`
    Department   string    `json:"department"`
    CreatedAt    time.Time `json:"created_at"`
    UpdatedAt    time.Time `json:"updated_at"`
}

### リポジトリインターフェース

```go
// internal/domain/repositories/material_repository.go
package repositories

import (
    "context"
    "factory-bookkeeping/internal/domain/entities"
)

type MaterialRepository interface {
    Create(ctx context.Context, material *entities.Material) error
    GetByID(ctx context.Context, id uint) (*entities.Material, error)
    GetAll(ctx context.Context, filters map[string]interface{}) ([]*entities.Material, error)
    Update(ctx context.Context, material *entities.Material) error
    Delete(ctx context.Context, id uint) error
    GetByFIFO(ctx context.Context, materialName string) ([]*entities.Material, error)
}

// internal/domain/repositories/labor_repository.go
type LaborRepository interface {
    Create(ctx context.Context, labor *entities.Labor) error
    GetByID(ctx context.Context, id uint) (*entities.Labor, error)
    GetAll(ctx context.Context, filters map[string]interface{}) ([]*entities.Labor, error)
    Update(ctx context.Context, labor *entities.Labor) error
    Delete(ctx context.Context, id uint) error
    GetByDepartment(ctx context.Context, department string) ([]*entities.Labor, error)
    GetByDateRange(ctx context.Context, startDate, endDate time.Time) ([]*entities.Labor, error)
}

// internal/domain/repositories/overhead_repository.go
type OverheadRepository interface {
    Create(ctx context.Context, overhead *entities.OverheadCost) error
    GetByID(ctx context.Context, id uint) (*entities.OverheadCost, error)
    GetAll(ctx context.Context, filters map[string]interface{}) ([]*entities.OverheadCost, error)
    Update(ctx context.Context, overhead *entities.OverheadCost) error
    Delete(ctx context.Context, id uint) error
    GetByPeriod(ctx context.Context, period time.Time) ([]*entities.OverheadCost, error)
}

// internal/domain/repositories/cost_calculation_repository.go
type CostCalculationRepository interface {
    Create(ctx context.Context, sheet *entities.CostCalculationSheet) error
    GetByID(ctx context.Context, id uint) (*entities.CostCalculationSheet, error)
    GetAll(ctx context.Context, filters map[string]interface{}) ([]*entities.CostCalculationSheet, error)
    Update(ctx context.Context, sheet *entities.CostCalculationSheet) error
    Delete(ctx context.Context, id uint) error
}
```

### ユースケース定義

```go
// internal/application/usecases/material_usecase.go
package usecases

import (
    "context"
    "factory-bookkeeping/internal/domain/entities"
    "factory-bookkeeping/internal/domain/repositories"
)

type MaterialUsecase interface {
    CreateMaterial(ctx context.Context, material *entities.Material) error
    GetMaterial(ctx context.Context, id uint) (*entities.Material, error)
    GetMaterials(ctx context.Context, filters map[string]interface{}) ([]*entities.Material, error)
    UpdateMaterial(ctx context.Context, material *entities.Material) error
    DeleteMaterial(ctx context.Context, id uint) error
    CalculateFIFOCost(ctx context.Context, materialName string, requiredQuantity float64) (*FIFOResult, error)
}

type materialUsecase struct {
    materialRepo repositories.MaterialRepository
}

func NewMaterialUsecase(materialRepo repositories.MaterialRepository) MaterialUsecase {
    return &materialUsecase{
        materialRepo: materialRepo,
    }
}

func (u *materialUsecase) CreateMaterial(ctx context.Context, material *entities.Material) error {
    // バリデーション
    if !material.IsValidForCalculation() {
        return errors.New("invalid material data")
    }
    
    return u.materialRepo.Create(ctx, material)
}

type FIFOResult struct {
    TotalCost float64 `json:"total_cost"`
    UnitCost  float64 `json:"unit_cost"`
    Materials []*entities.Material `json:"materials_used"`
}

func (u *materialUsecase) CalculateFIFOCost(ctx context.Context, materialName string, requiredQuantity float64) (*FIFOResult, error) {
    materials, err := u.materialRepo.GetByFIFO(ctx, materialName)
    if err != nil {
        return nil, err
    }
    
    totalCost := 0.0
    remainingQuantity := requiredQuantity
    usedMaterials := make([]*entities.Material, 0)
    
    for _, material := range materials {
        if remainingQuantity <= 0 {
            break
        }
        
        usedQuantity := math.Min(remainingQuantity, material.Quantity)
        totalCost += usedQuantity * material.UnitPrice
        remainingQuantity -= usedQuantity
        
        usedMaterial := *material
        usedMaterial.Quantity = usedQuantity
        usedMaterials = append(usedMaterials, &usedMaterial)
    }
    
    return &FIFOResult{
        TotalCost: totalCost,
        UnitCost:  totalCost / requiredQuantity,
        Materials: usedMaterials,
    }, nil
}
```

```go
// internal/application/usecases/cost_calculation_usecase.go
package usecases

type CostCalculationUsecase interface {
    CalculateIndividualCost(ctx context.Context, sheetID uint) (*entities.CostCalculationResult, error)
    CalculateProcessCost(ctx context.Context, params ProcessCostParams) (*entities.CostCalculationResult, error)
    CreateCalculationSheet(ctx context.Context, sheet *entities.CostCalculationSheet) error
}

type costCalculationUsecase struct {
    sheetRepo    repositories.CostCalculationRepository
    materialRepo repositories.MaterialRepository
    laborRepo    repositories.LaborRepository
    overheadRepo repositories.OverheadRepository
}

func NewCostCalculationUsecase(
    sheetRepo repositories.CostCalculationRepository,
    materialRepo repositories.MaterialRepository,
    laborRepo repositories.LaborRepository,
    overheadRepo repositories.OverheadRepository,
) CostCalculationUsecase {
    return &costCalculationUsecase{
        sheetRepo:    sheetRepo,
        materialRepo: materialRepo,
        laborRepo:    laborRepo,
        overheadRepo: overheadRepo,
    }
}

func (u *costCalculationUsecase) CalculateIndividualCost(ctx context.Context, sheetID uint) (*entities.CostCalculationResult, error) {
    sheet, err := u.sheetRepo.GetByID(ctx, sheetID)
    if err != nil {
        return nil, err
    }
    
    return sheet.CalculateTotalCosts(), nil
}
```
```

#### 労務費モデル
```go
type Labor struct {
    ID           uint      `gorm:"primaryKey" json:"id"`
    EmployeeID   string    `gorm:"not null" json:"employee_id" validate:"required"`
    EmployeeName string    `gorm:"not null" json:"employee_name" validate:"required"`
    WorkHours    float64   `gorm:"not null" json:"work_hours" validate:"required,gt=0"`
    HourlyRate   float64   `gorm:"not null" json:"hourly_rate" validate:"required,gt=0"`
    Department   string    `gorm:"not null" json:"department" validate:"required"`
    IsDirectLabor bool     `gorm:"not null" json:"is_direct_labor"`
    WorkDate     time.Time `gorm:"not null" json:"work_date"`
    TotalAmount  float64   `gorm:"-" json:"total_amount"` // 計算フィールド
    CreatedAt    time.Time `json:"created_at"`
    UpdatedAt    time.Time `json:"updated_at"`
}

func (l *Labor) CalculateTotalAmount() {
    l.TotalAmount = l.WorkHours * l.HourlyRate
}
```

#### 製造間接費モデル
```go
type OverheadCost struct {
    ID              uint      `gorm:"primaryKey" json:"id"`
    Category        string    `gorm:"not null" json:"category" validate:"required"`
    Amount          float64   `gorm:"not null" json:"amount" validate:"required,gt=0"`
    AllocationBase  string    `gorm:"not null" json:"allocation_base" validate:"required"`
    Department      string    `gorm:"not null" json:"department" validate:"required"`
    Period          time.Time `gorm:"not null" json:"period"`
    Description     string    `json:"description"`
    CreatedAt       time.Time `json:"created_at"`
    UpdatedAt       time.Time `json:"updated_at"`
}
```

#### 原価計算書モデル
```go
type CostCalculationSheet struct {
    ID                  uint                `gorm:"primaryKey" json:"id"`
    ProductID          string              `gorm:"not null" json:"product_id" validate:"required"`
    ProductName        string              `gorm:"not null" json:"product_name" validate:"required"`
    CalculationMethod  string              `gorm:"not null" json:"calculation_method" validate:"required,oneof=individual process standard"`
    MaterialCosts      []Material          `gorm:"foreignKey:SheetID" json:"material_costs"`
    LaborCosts         []Labor             `gorm:"foreignKey:SheetID" json:"labor_costs"`
    OverheadCosts      []OverheadCost      `gorm:"foreignKey:SheetID" json:"overhead_costs"`
    TotalMaterialCost  float64             `gorm:"-" json:"total_material_cost"`
    TotalLaborCost     float64             `gorm:"-" json:"total_labor_cost"`
    TotalOverheadCost  float64             `gorm:"-" json:"total_overhead_cost"`
    TotalCost          float64             `gorm:"-" json:"total_cost"`
    CalculatedAt       time.Time           `json:"calculated_at"`
    CreatedAt          time.Time           `json:"created_at"`
    UpdatedAt          time.Time           `json:"updated_at"`
}
```

## 原価計算サービス層

### 計算エンジン
```go
type CostCalculationService interface {
    // 個別原価計算
    CalculateIndividualCost(sheetID uint) (*CostCalculationResult, error)
    
    // 総合原価計算
    CalculateProcessCost(params ProcessCostParams) (*CostCalculationResult, error)
    
    // 標準原価計算
    CalculateStandardCost(params StandardCostParams) (*CostCalculationResult, error)
    
    // 差異分析
    AnalyzeVariance(actual, standard *CostCalculationResult) (*VarianceAnalysis, error)
}

type CostCalculationResult struct {
    MaterialCost    float64 `json:"material_cost"`
    LaborCost      float64 `json:"labor_cost"`
    OverheadCost   float64 `json:"overhead_cost"`
    TotalCost      float64 `json:"total_cost"`
    UnitCost       float64 `json:"unit_cost"`
    Quantity       float64 `json:"quantity"`
    CalculationDetails map[string]interface{} `json:"calculation_details"`
}
```

### 先入先出法(FIFO)計算サービス
```go
type FIFOCalculator struct {
    repository repositories.MaterialRepository
}

func (f *FIFOCalculator) CalculateMaterialCost(materialID string, requiredQuantity float64) (*MaterialCostResult, error) {
    materials, err := f.repository.GetMaterialsByFIFO(materialID)
    if err != nil {
        return nil, err
    }
    
    totalCost := 0.0
    remainingQuantity := requiredQuantity
    
    for _, material := range materials {
        if remainingQuantity <= 0 {
            break
        }
        
        usedQuantity := math.Min(remainingQuantity, material.Quantity)
        totalCost += usedQuantity * material.UnitPrice
        remainingQuantity -= usedQuantity
    }
    
    return &MaterialCostResult{
        TotalCost: totalCost,
        UnitCost:  totalCost / requiredQuantity,
    }, nil
}
```

## API エンドポイント設計

### RESTful API 構造
```go
// ルーティング設定
func SetupRoutes(r *gin.Engine) {
    api := r.Group("/api/v1")
    
    // 認証
    auth := api.Group("/auth")
    {
        auth.POST("/login", handlers.Login)
        auth.POST("/register", handlers.Register)
        auth.POST("/refresh", handlers.RefreshToken)
    }
    
    // 認証が必要なエンドポイント
    protected := api.Group("/")
    protected.Use(middleware.JWTAuth())
    
    // 材料費管理
    materials := protected.Group("/materials")
    {
        materials.GET("", handlers.GetMaterials)
        materials.POST("", handlers.CreateMaterial)
        materials.GET("/:id", handlers.GetMaterial)
        materials.PUT("/:id", handlers.UpdateMaterial)
        materials.DELETE("/:id", handlers.DeleteMaterial)
        materials.POST("/batch", handlers.BatchCreateMaterials)
    }
    
    // 労務費管理
    labors := protected.Group("/labors")
    {
        labors.GET("", handlers.GetLabors)
        labors.POST("", handlers.CreateLabor)
        labors.GET("/:id", handlers.GetLabor)
        labors.PUT("/:id", handlers.UpdateLabor)
        labors.DELETE("/:id", handlers.DeleteLabor)
        labors.GET("/department/:dept", handlers.GetLaborsByDepartment)
    }
    
    // 製造間接費管理
    overheads := protected.Group("/overheads")
    {
        overheads.GET("", handlers.GetOverheads)
        overheads.POST("", handlers.CreateOverhead)
        overheads.GET("/:id", handlers.GetOverhead)
        overheads.PUT("/:id", handlers.UpdateOverhead)
        overheads.DELETE("/:id", handlers.DeleteOverhead)
        overheads.POST("/allocate", handlers.AllocateOverheadCosts)
    }
    
    // 原価計算
    calculations := protected.Group("/calculations")
    {
        calculations.POST("/individual", handlers.CalculateIndividualCost)
        calculations.POST("/process", handlers.CalculateProcessCost)
        calculations.POST("/standard", handlers.CalculateStandardCost)
        calculations.GET("/sheets", handlers.GetCalculationSheets)
        calculations.GET("/sheets/:id", handlers.GetCalculationSheet)
        calculations.POST("/variance-analysis", handlers.AnalyzeVariance)
    }
    
    // レポート
    reports := protected.Group("/reports")
    {
        reports.GET("/cost-summary", handlers.GetCostSummaryReport)
        reports.GET("/variance-report", handlers.GetVarianceReport)
        reports.GET("/department-cost", handlers.GetDepartmentCostReport)
        reports.POST("/export", handlers.ExportReport)
    }
}
```

### ハンドラー実装例
```go
type MaterialHandler struct {
    service services.MaterialService
}

func (h *MaterialHandler) CreateMaterial(c *gin.Context) {
    var req CreateMaterialRequest
    if err := c.ShouldBindJSON(&req); err != nil {
        utils.ErrorResponse(c, http.StatusBadRequest, "Invalid request", err)
        return
    }
    
    if err := utils.ValidateStruct(&req); err != nil {
        utils.ErrorResponse(c, http.StatusBadRequest, "Validation failed", err)
        return
    }
    
    material, err := h.service.CreateMaterial(&req)
    if err != nil {
        utils.ErrorResponse(c, http.StatusInternalServerError, "Failed to create material", err)
        return
    }
    
    utils.SuccessResponse(c, http.StatusCreated, "Material created successfully", material)
}
```

## データベース設計

## データベース設計

### GORM設定
```go
// infrastructure/database/connection.go
type Database struct {
    DB *gorm.DB
}

func NewDatabase(config *Config) (*Database, error) {
    dsn := fmt.Sprintf("host=%s user=%s password=%s dbname=%s port=%s sslmode=disable",
        config.DBHost, config.DBUser, config.DBPassword, config.DBName, config.DBPort)
    
    db, err := gorm.Open(postgres.Open(dsn), &gorm.Config{
        Logger: logger.Default.LogMode(logger.Info),
        NamingStrategy: schema.NamingStrategy{
            TablePrefix: "factory_",
            SingularTable: false,
        },
    })
    
    if err != nil {
        return nil, err
    }
    
    return &Database{DB: db}, nil
}
```

### go-migrateマイグレーション
```sql
-- migrations/000001_create_materials_table.up.sql
CREATE TABLE factory_materials (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    unit VARCHAR(50) NOT NULL,
    unit_price DECIMAL(10,2) NOT NULL CHECK (unit_price > 0),
    quantity DECIMAL(10,3) NOT NULL CHECK (quantity > 0),
    purchase_date TIMESTAMP NOT NULL,
    department VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_factory_materials_purchase_date ON factory_materials(purchase_date);
CREATE INDEX idx_factory_materials_department ON factory_materials(department);
```

```sql
-- migrations/000001_create_materials_table.down.sql
DROP INDEX IF EXISTS idx_factory_materials_department;
DROP INDEX IF EXISTS idx_factory_materials_purchase_date;
DROP TABLE IF EXISTS factory_materials;
```

```sql
-- migrations/000002_create_labors_table.up.sql
CREATE TABLE factory_labors (
    id SERIAL PRIMARY KEY,
    employee_id VARCHAR(100) NOT NULL,
    employee_name VARCHAR(255) NOT NULL,
    work_hours DECIMAL(5,2) NOT NULL CHECK (work_hours > 0),
    hourly_rate DECIMAL(8,2) NOT NULL CHECK (hourly_rate > 0),
    department VARCHAR(100) NOT NULL,
    is_direct_labor BOOLEAN NOT NULL DEFAULT TRUE,
    work_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_factory_labors_employee_id ON factory_labors(employee_id);
CREATE INDEX idx_factory_labors_work_date ON factory_labors(work_date);
CREATE INDEX idx_factory_labors_department ON factory_labors(department);
```

```sql
-- migrations/000003_create_overhead_costs_table.up.sql
CREATE TABLE factory_overhead_costs (
    id SERIAL PRIMARY KEY,
    category VARCHAR(100) NOT NULL,
    amount DECIMAL(12,2) NOT NULL CHECK (amount > 0),
    allocation_base VARCHAR(100) NOT NULL,
    department VARCHAR(100) NOT NULL,
    period DATE NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_factory_overhead_costs_category ON factory_overhead_costs(category);
CREATE INDEX idx_factory_overhead_costs_period ON factory_overhead_costs(period);
CREATE INDEX idx_factory_overhead_costs_department ON factory_overhead_costs(department);
```

### マイグレーション実行スクリプト
```bash
#!/bin/bash
# scripts/migrate.sh

# マイグレーション実行
migrate_up() {
    migrate -path ./infrastructure/database/migrations \
            -database "postgres://$DB_USER:$DB_PASSWORD@$DB_HOST:$DB_PORT/$DB_NAME?sslmode=disable" \
            up
}

# マイグレーション取り消し
migrate_down() {
    migrate -path ./infrastructure/database/migrations \
            -database "postgres://$DB_USER:$DB_PASSWORD@$DB_HOST:$DB_PORT/$DB_NAME?sslmode=disable" \
            down $1
}

# 新しいマイグレーション作成
create_migration() {
    migrate create -ext sql -dir ./infrastructure/database/migrations -seq $1
}

case $1 in
    up)
        migrate_up
        ;;
    down)
        migrate_down $2
        ;;
    create)
        create_migration $2
        ;;
    *)
        echo "Usage: $0 {up|down|create} [args...]"
        exit 1
        ;;
esac
```

### マイグレーション
```go
// migrations/001_create_materials_table.up.sql
CREATE TABLE materials (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    unit VARCHAR(50) NOT NULL,
    unit_price DECIMAL(10,2) NOT NULL CHECK (unit_price > 0),
    quantity DECIMAL(10,3) NOT NULL CHECK (quantity > 0),
    purchase_date TIMESTAMP NOT NULL,
    department VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_materials_purchase_date ON materials(purchase_date);
CREATE INDEX idx_materials_department ON materials(department);
```

### トランザクション管理
```go
func (s *CostCalculationService) CalculateAndSave(params CalculationParams) error {
    tx := s.db.Begin()
    defer func() {
        if r := recover(); r != nil {
            tx.Rollback()
        }
    }()
    
    if err := tx.Error; err != nil {
        return err
    }
    
    // 原価計算実行
    result, err := s.performCalculation(tx, params)
    if err != nil {
        tx.Rollback()
        return err
    }
    
    // 結果保存
    if err := s.saveCalculationResult(tx, result); err != nil {
        tx.Rollback()
        return err
    }
    
    return tx.Commit().Error
}
```

## セキュリティ・認証

### Auth0統合
```go
// infrastructure/auth/auth0_client.go
type Auth0Client struct {
    domain        string
    clientID      string
    clientSecret  string
    audience      string
}

func NewAuth0Client(config *Config) *Auth0Client {
    return &Auth0Client{
        domain:       config.Auth0Domain,
        clientID:     config.Auth0ClientID,
        clientSecret: config.Auth0ClientSecret,
        audience:     config.Auth0Audience,
    }
}

// トークン検証
func (a *Auth0Client) ValidateToken(tokenString string) (*auth0.UserInfo, error) {
    // JWT検証ロジック
    token, err := jwt.Parse(tokenString, func(token *jwt.Token) (interface{}, error) {
        // 公開鍵取得
        return a.getPublicKey(token)
    })
    
    if err != nil || !token.Valid {
        return nil, errors.New("invalid token")
    }
    
    // ユーザー情報取得
    return a.getUserInfo(token)
}
```

### Auth0ミドルウェア
```go
// presentation/middleware/auth.go
func Auth0Middleware(auth0Client *auth0.Auth0Client) gin.HandlerFunc {
    return func(c *gin.Context) {
        authHeader := c.GetHeader("Authorization")
        if authHeader == "" {
            c.JSON(401, gin.H{"error": "Authorization header required"})
            c.Abort()
            return
        }
        
        tokenString := strings.TrimPrefix(authHeader, "Bearer ")
        
        userInfo, err := auth0Client.ValidateToken(tokenString)
        if err != nil {
            c.JSON(401, gin.H{"error": "Invalid token"})
            c.Abort()
            return
        }
        
        c.Set("user", userInfo)
        c.Next()
    }
}
```

### 環境変数設定
```bash
# .env ファイル
# データベース設定
DATABASE_URL=postgres://username:password@localhost:5432/factory_bookkeeping?sslmode=disable
DB_HOST=localhost
DB_PORT=5432
DB_NAME=factory_bookkeeping
DB_USER=username
DB_PASSWORD=password

# Auth0設定
AUTH0_DOMAIN=your-auth0-domain.auth0.com
AUTH0_CLIENT_ID=your-client-id
AUTH0_CLIENT_SECRET=your-client-secret
AUTH0_AUDIENCE=your-api-audience

# Redis設定
REDIS_URL=redis://localhost:6379
REDIS_PASSWORD=

# アプリケーション設定
APP_ENV=development
APP_PORT=8080
LOG_LEVEL=info

# CORS設定
CORS_ALLOWED_ORIGINS=http://localhost:3000,http://localhost:3001
CORS_ALLOWED_METHODS=GET,POST,PUT,DELETE,OPTIONS
CORS_ALLOWED_HEADERS=Origin,Content-Type,Accept,Authorization
```

## セキュリティ・認証

### JWT認証
```go
type JWTClaims struct {
    UserID   uint   `json:"user_id"`
    Username string `json:"username"`
    Role     string `json:"role"`
    jwt.StandardClaims
}

func GenerateToken(user *models.User) (string, error) {
    claims := &JWTClaims{
        UserID:   user.ID,
        Username: user.Username,
        Role:     user.Role,
        StandardClaims: jwt.StandardClaims{
            ExpiresAt: time.Now().Add(time.Hour * 24).Unix(),
            IssuedAt:  time.Now().Unix(),
        },
    }
    
    token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
    return token.SignedString([]byte(config.JWTSecret))
}
```

## パフォーマンス最適化

### データベース最適化
- **インデックス戦略** - 検索パフォーマンス向上
- **クエリ最適化** - N+1問題の回避
- **コネクションプール** - データベース接続の効率化
- **読み書き分離** - マスター/スレーブ構成

### キャッシュ戦略
```go
type CacheService struct {
    redis *redis.Client
}

func (c *CacheService) CacheCalculationResult(key string, result *CostCalculationResult, duration time.Duration) error {
    data, err := json.Marshal(result)
    if err != nil {
        return err
    }
    
    return c.redis.Set(key, data, duration).Err()
}
```

## エラーハンドリング・ログ

### 構造化ログ
```go
type Logger struct {
    *logrus.Logger
}

func (l *Logger) LogCostCalculation(sheetID uint, method string, result *CostCalculationResult) {
    l.WithFields(logrus.Fields{
        "sheet_id": sheetID,
        "method":   method,
        "total_cost": result.TotalCost,
        "timestamp": time.Now(),
    }).Info("Cost calculation completed")
}
```

### カスタムエラー
```go
type CostCalculationError struct {
    Code    string `json:"code"`
    Message string `json:"message"`
    Details map[string]interface{} `json:"details,omitempty"`
}

func (e *CostCalculationError) Error() string {
    return e.Message
}
```

## テスト戦略

### ユニットテスト
```go
func TestFIFOCalculator_CalculateMaterialCost(t *testing.T) {
    mockRepo := &mocks.MaterialRepository{}
    calculator := &FIFOCalculator{repository: mockRepo}
    
    materials := []models.Material{
        {UnitPrice: 100, Quantity: 10},
        {UnitPrice: 110, Quantity: 5},
    }
    
    mockRepo.On("GetMaterialsByFIFO", "MAT001").Return(materials, nil)
    
    result, err := calculator.CalculateMaterialCost("MAT001", 12)
    
    assert.NoError(t, err)
    assert.Equal(t, 1120.0, result.TotalCost) // (100*10) + (110*2)
}
```

この指示書に従って、工場簿記の原価計算に特化したGo + Gin バックエンドAPIを開発してください。
