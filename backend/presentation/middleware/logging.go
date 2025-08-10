package middleware

import (
	"time"

	"github.com/gin-gonic/gin"
	"github.com/sirupsen/logrus"
)

func LoggingMiddleware() gin.HandlerFunc {
	return func(c *gin.Context) {
		startTime := time.Now()

		// リクエスト処理
		c.Next()

		// レスポンス後のログ出力
		latency := time.Since(startTime)
		clientIP := c.ClientIP()
		method := c.Request.Method
		statusCode := c.Writer.Status()
		path := c.Request.URL.Path
		userAgent := c.Request.UserAgent()

		// ユーザー情報取得（認証済みの場合）
		userID, exists := c.Get("user_id")
		if !exists {
			userID = "anonymous"
		}

		logrus.WithFields(logrus.Fields{
			"status_code": statusCode,
			"latency":     latency,
			"client_ip":   clientIP,
			"method":      method,
			"path":        path,
			"user_agent":  userAgent,
			"user_id":     userID,
		}).Info("HTTP Request")

		// エラーログ
		if len(c.Errors) > 0 {
			logrus.WithFields(logrus.Fields{
				"path":   path,
				"method": method,
				"errors": c.Errors.String(),
			}).Error("Request errors")
		}
	}
}
