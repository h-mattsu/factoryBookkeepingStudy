package database

import (
	"fmt"

	"factory-bookkeeping/domain/entities"
	"factory-bookkeeping/infrastructure/config"

	"gorm.io/driver/postgres"
	"gorm.io/gorm"
	"gorm.io/gorm/logger"
	"gorm.io/gorm/schema"
)

type Database struct {
	DB *gorm.DB
}

func NewConnection(config *config.Config) (*Database, error) {
	var dsn string
	
	if config.DatabaseURL != "" {
		dsn = config.DatabaseURL
	} else {
		dsn = fmt.Sprintf("host=%s user=%s password=%s dbname=%s port=%s sslmode=disable TimeZone=Asia/Tokyo",
			config.DBHost, config.DBUser, config.DBPassword, config.DBName, config.DBPort)
	}

	// ログレベル設定
	logLevel := logger.Silent
	if config.AppEnv == "development" {
		logLevel = logger.Info
	}

	db, err := gorm.Open(postgres.Open(dsn), &gorm.Config{
		Logger: logger.Default.LogMode(logLevel),
		NamingStrategy: schema.NamingStrategy{
			TablePrefix:   "factory_",
			SingularTable: false,
		},
	})

	if err != nil {
		return nil, fmt.Errorf("failed to connect to database: %w", err)
	}

	// データベース接続プール設定
	sqlDB, err := db.DB()
	if err != nil {
		return nil, fmt.Errorf("failed to get underlying sql.DB: %w", err)
	}

	// 接続プール設定
	sqlDB.SetMaxIdleConns(10)
	sqlDB.SetMaxOpenConns(100)

	return &Database{DB: db}, nil
}

// AutoMigrate - 開発環境でのみ使用
func AutoMigrate(db *gorm.DB) error {
	return db.AutoMigrate(
		&entities.Material{},
		&entities.Labor{},
		&entities.OverheadCost{},
		&entities.CostCalculationSheet{},
	)
}

// Close データベース接続を閉じる
func (d *Database) Close() error {
	sqlDB, err := d.DB.DB()
	if err != nil {
		return err
	}
	return sqlDB.Close()
}
