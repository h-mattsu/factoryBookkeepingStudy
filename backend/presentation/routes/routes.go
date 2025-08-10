package routes

import (
	"factory-bookkeeping/infrastructure/config"
	"factory-bookkeeping/infrastructure/database"
	"factory-bookkeeping/presentation/handlers"
	"factory-bookkeeping/presentation/middleware"

	"github.com/gin-gonic/gin"
)

func SetupRoutes(router *gin.Engine, db *database.Database, config *config.Config) {
	// ミドルウェア設定
	router.Use(middleware.LoggingMiddleware())
	router.Use(middleware.NewCORSMiddleware(config))

	// ヘルスチェック
	router.GET("/health", func(c *gin.Context) {
		c.JSON(200, gin.H{
			"status":  "healthy",
			"service": "factory-bookkeeping-api",
			"version": "1.0.0",
		})
	})

	// API v1 グループ
	v1 := router.Group("/api/v1")

	// 認証ミドルウェア（現在は無効化）
	// authMiddleware := middleware.NewAuthMiddleware(config)

	// パブリックエンドポイント
	public := v1.Group("/public")
	{
		public.GET("/info", handlers.GetSystemInfo)
	}

	// 認証なしでアクセス可能なエンドポイント（開発用）
	// protected := v1.Group("/")
	// protected.Use(authMiddleware.Auth0Middleware())

	// 材料費管理（認証なし）
	materials := v1.Group("/materials")
	{
		materials.GET("", handlers.GetMaterials)
		materials.POST("", handlers.CreateMaterial)
		materials.GET("/:id", handlers.GetMaterial)
		materials.PUT("/:id", handlers.UpdateMaterial)
		materials.DELETE("/:id", handlers.DeleteMaterial)
		materials.POST("/batch", handlers.BatchCreateMaterials)
		materials.GET("/fifo/:name", handlers.CalculateFIFOCost)
	}

	// 労務費管理（認証なし）
	labors := v1.Group("/labors")
	{
		labors.GET("", handlers.GetLabors)
		labors.POST("", handlers.CreateLabor)
		labors.GET("/:id", handlers.GetLabor)
		labors.PUT("/:id", handlers.UpdateLabor)
		labors.DELETE("/:id", handlers.DeleteLabor)
		labors.GET("/department/:dept", handlers.GetLaborsByDepartment)
		labors.GET("/employee/:id", handlers.GetLaborsByEmployee)
	}

	// 製造間接費管理（認証なし）
	overheads := v1.Group("/overheads")
	{
		overheads.GET("", handlers.GetOverheads)
		overheads.POST("", handlers.CreateOverhead)
		overheads.GET("/:id", handlers.GetOverhead)
		overheads.PUT("/:id", handlers.UpdateOverhead)
		overheads.DELETE("/:id", handlers.DeleteOverhead)
		overheads.GET("/period/:period", handlers.GetOverheadsByPeriod)
		overheads.GET("/category/:category", handlers.GetOverheadsByCategory)
	}

	// 原価計算（認証なし）
	calculations := v1.Group("/calculations")
	{
		calculations.POST("", handlers.CreateCalculationSheet)
		calculations.GET("", handlers.GetCalculationSheets)
		calculations.GET("/:id", handlers.GetCalculationSheet)
		calculations.PUT("/:id", handlers.UpdateCalculationSheet)
		calculations.DELETE("/:id", handlers.DeleteCalculationSheet)
		calculations.POST("/:id/calculate", handlers.CalculateCosts)
		calculations.GET("/product/:productId", handlers.GetCalculationsByProduct)
	}

	// レポート（認証なし）
	reports := v1.Group("/reports")
	{
		reports.GET("/cost-summary", handlers.GetCostSummaryReport)
		reports.GET("/variance-analysis", handlers.GetVarianceAnalysisReport)
		reports.GET("/department-costs", handlers.GetDepartmentCostReport)
		reports.POST("/export", handlers.ExportReport)
	}
}
