package middleware

import (
	"fmt"
	"net/http"
	"strings"

	"factory-bookkeeping/infrastructure/config"

	"github.com/gin-gonic/gin"
)

type AuthMiddleware struct {
	config *config.Config
}

func NewAuthMiddleware(config *config.Config) *AuthMiddleware {
	return &AuthMiddleware{
		config: config,
	}
}

// Auth0Middleware Auth0認証ミドルウェア
func (a *AuthMiddleware) Auth0Middleware() gin.HandlerFunc {
	return func(c *gin.Context) {
		// 開発環境では認証をスキップ（オプション）
		if a.config.AppEnv == "development" && c.GetHeader("X-Skip-Auth") == "true" {
			c.Set("user_id", "dev-user")
			c.Set("user_email", "dev@example.com")
			c.Next()
			return
		}

		authHeader := c.GetHeader("Authorization")
		if authHeader == "" {
			c.JSON(http.StatusUnauthorized, gin.H{
				"error":   "Authorization header required",
				"message": "Please provide a valid access token",
			})
			c.Abort()
			return
		}

		// Bearer トークンの検証
		tokenString := strings.TrimPrefix(authHeader, "Bearer ")
		if tokenString == authHeader {
			c.JSON(http.StatusUnauthorized, gin.H{
				"error":   "Invalid authorization header format",
				"message": "Authorization header must be in format: Bearer <token>",
			})
			c.Abort()
			return
		}

		// TODO: Auth0 JWT検証の実装
		// 現在は簡易実装、実際のAuth0 JWT検証に置き換える必要がある
		userInfo, err := a.validateAuth0Token(tokenString)
		if err != nil {
			c.JSON(http.StatusUnauthorized, gin.H{
				"error":   "Invalid token",
				"message": err.Error(),
			})
			c.Abort()
			return
		}

		// ユーザー情報をコンテキストに設定
		c.Set("user_id", userInfo.UserID)
		c.Set("user_email", userInfo.Email)
		c.Set("user_roles", userInfo.Roles)

		c.Next()
	}
}

// UserInfo Auth0ユーザー情報
type UserInfo struct {
	UserID string   `json:"user_id"`
	Email  string   `json:"email"`
	Roles  []string `json:"roles"`
}

// validateAuth0Token Auth0トークンの検証
// TODO: 実際のAuth0 SDK を使用した実装に置き換える
func (a *AuthMiddleware) validateAuth0Token(tokenString string) (*UserInfo, error) {
	// 開発用の簡易実装
	// 実際のプロダクションでは Auth0 の公開鍵を使用してJWTを検証する
	
	// Auth0 JWT検証のサンプル実装
	// github.com/auth0/go-jwt-middleware/v2 を使用
	
	// 暫定的な実装
	if tokenString == "valid-token" {
		return &UserInfo{
			UserID: "auth0|user123",
			Email:  "user@example.com",
			Roles:  []string{"user"},
		}, nil
	}

	return nil, fmt.Errorf("invalid token")
}
