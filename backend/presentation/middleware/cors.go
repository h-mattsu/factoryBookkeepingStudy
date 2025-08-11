package middleware

import (
	"fmt"

	"factory-bookkeeping/infrastructure/config"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

func NewCORSMiddleware(config *config.Config) gin.HandlerFunc {
	// まず最もシンプルなDefault設定を試す
	fmt.Printf("Using CORS Default configuration for development\n")
	return cors.Default()
}
