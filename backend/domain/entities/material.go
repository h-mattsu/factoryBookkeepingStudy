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

// TableName GORMのテーブル名を指定
func (Material) TableName() string {
	return "factory_materials"
}

// ビジネスルール
func (m *Material) CalculateTotalAmount() float64 {
	return m.UnitPrice * m.Quantity
}

func (m *Material) IsValidForCalculation() bool {
	return m.UnitPrice > 0 && m.Quantity > 0 && m.Name != ""
}

func (m *Material) IsExpired(days int) bool {
	return time.Since(m.PurchaseDate).Hours() > float64(days*24)
}
