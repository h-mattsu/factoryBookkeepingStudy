package config

import (
	"os"
	"strconv"
	"strings"
)

type Config struct {
	// アプリケーション設定
	AppEnv   string
	AppPort  string
	LogLevel string

	// データベース設定
	DatabaseURL string
	DBHost      string
	DBPort      string
	DBName      string
	DBUser      string
	DBPassword  string

	// Auth0設定
	Auth0Domain       string
	Auth0ClientID     string
	Auth0ClientSecret string
	Auth0Audience     string

	// Redis設定
	RedisURL      string
	RedisPassword string

	// CORS設定
	CORSAllowedOrigins []string
	CORSAllowedMethods []string
	CORSAllowedHeaders []string

	// アプリケーション固有設定
	FactoryName     string
	CompanyName     string
	DefaultCurrency string
}

func Load() *Config {
	config := &Config{
		AppEnv:   getEnv("APP_ENV", "development"),
		AppPort:  getEnv("APP_PORT", "8080"),
		LogLevel: getEnv("LOG_LEVEL", "info"),

		DatabaseURL: getEnv("DATABASE_URL", ""),
		DBHost:      getEnv("DB_HOST", "localhost"),
		DBPort:      getEnv("DB_PORT", "5432"),
		DBName:      getEnv("DB_NAME", "factory_bookkeeping"),
		DBUser:      getEnv("DB_USER", "postgres"),
		DBPassword:  getEnv("DB_PASSWORD", ""),

		Auth0Domain:       getEnv("AUTH0_DOMAIN", ""),
		Auth0ClientID:     getEnv("AUTH0_CLIENT_ID", ""),
		Auth0ClientSecret: getEnv("AUTH0_CLIENT_SECRET", ""),
		Auth0Audience:     getEnv("AUTH0_AUDIENCE", ""),

		RedisURL:      getEnv("REDIS_URL", "redis://localhost:6379"),
		RedisPassword: getEnv("REDIS_PASSWORD", ""),

		FactoryName:     getEnv("FACTORY_NAME", "Factory Bookkeeping System"),
		CompanyName:     getEnv("COMPANY_NAME", "Your Company"),
		DefaultCurrency: getEnv("DEFAULT_CURRENCY", "JPY"),
	}

	// CORS設定（カンマ区切りの文字列から配列に変換）
	config.CORSAllowedOrigins = parseStringSlice(getEnv("CORS_ALLOWED_ORIGINS", "http://localhost:3000"))
	config.CORSAllowedMethods = parseStringSlice(getEnv("CORS_ALLOWED_METHODS", "GET,POST,PUT,DELETE,OPTIONS"))
	config.CORSAllowedHeaders = parseStringSlice(getEnv("CORS_ALLOWED_HEADERS", "Origin,Content-Type,Accept,Authorization"))

	return config
}

func getEnv(key, defaultValue string) string {
	if value := os.Getenv(key); value != "" {
		return value
	}
	return defaultValue
}

func getEnvAsInt(key string, defaultValue int) int {
	if value := os.Getenv(key); value != "" {
		if intValue, err := strconv.Atoi(value); err == nil {
			return intValue
		}
	}
	return defaultValue
}

func getEnvAsBool(key string, defaultValue bool) bool {
	if value := os.Getenv(key); value != "" {
		if boolValue, err := strconv.ParseBool(value); err == nil {
			return boolValue
		}
	}
	return defaultValue
}

func parseStringSlice(value string) []string {
	if value == "" {
		return []string{}
	}
	
	var result []string
	for _, item := range strings.Split(value, ",") {
		if trimmed := strings.TrimSpace(item); trimmed != "" {
			result = append(result, trimmed)
		}
	}
	return result
}
