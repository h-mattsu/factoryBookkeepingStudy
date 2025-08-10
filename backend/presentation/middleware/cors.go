package middleware

import (
	"time"

	"factory-bookkeeping/infrastructure/config"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

func NewCORSMiddleware(config *config.Config) gin.HandlerFunc {
	return cors.New(cors.Config{
		AllowOrigins:     config.CORSAllowedOrigins,
		AllowMethods:     config.CORSAllowedMethods,
		AllowHeaders:     config.CORSAllowedHeaders,
		ExposeHeaders:    []string{"Content-Length"},
		AllowCredentials: true,
		MaxAge:           12 * time.Hour,
	})
}
