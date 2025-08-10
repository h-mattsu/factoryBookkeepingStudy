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

// TableName GORMのテーブル名を指定
func (OverheadCost) TableName() string {
	return "factory_overhead_costs"
}

func (o *OverheadCost) IsValidForCalculation() bool {
	return o.Amount > 0 && o.Category != "" && o.AllocationBase != ""
}

// 配賦率計算
func (o *OverheadCost) CalculateAllocationRate(totalBase float64) float64 {
	if totalBase == 0 {
		return 0
	}
	return o.Amount / totalBase
}

// 月間コストかどうか
func (o *OverheadCost) IsMonthlyPeriod() bool {
	return o.Period.Day() == 1
}
