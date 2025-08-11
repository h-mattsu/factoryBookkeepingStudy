package main

import (
	"log"
	"os"

	"factory-bookkeeping/infrastructure/config"
	"factory-bookkeeping/infrastructure/database"
	"factory-bookkeeping/presentation/routes"

	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
)

func main() {
	// 環境変数読み込み
	if err := godotenv.Load(); err != nil {
		log.Printf("Warning: .env file not found: %v", err)
	}

	// 設定読み込み
	cfg := config.Load()

	// データベース接続
	db, err := database.NewConnection(cfg)
	if err != nil {
		log.Fatalf("Failed to connect to database: %v", err)
	}

	// Auto Migration（開発環境のみ）
	if cfg.AppEnv == "development" {
		if err := database.AutoMigrate(db.DB); err != nil {
			log.Fatalf("Failed to run auto migration: %v", err)
		}
	}

	// Ginエンジン設定
	if cfg.AppEnv == "production" {
		gin.SetMode(gin.ReleaseMode)
	}

	router := gin.New()

	// 手動でLogger and Recoveryミドルウェア追加
	router.Use(gin.Logger())
	router.Use(gin.Recovery())

	// ルーティング設定
	routes.SetupRoutes(router, db, cfg)

	// サーバー起動
	port := os.Getenv("APP_PORT")
	if port == "" {
		port = "8080"
	}

	log.Printf("Server starting on port %s", port)
	if err := router.Run(":" + port); err != nil {
		log.Fatalf("Failed to start server: %v", err)
	}
}
