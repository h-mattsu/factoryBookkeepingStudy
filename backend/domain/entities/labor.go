package entities

import (
	"time"

	"gorm.io/gorm"
)

type Labor struct {
	ID            uint           `gorm:"primaryKey" json:"id"`
	EmployeeID    string         `gorm:"not null;size:100" json:"employee_id"`
	EmployeeName  string         `gorm:"not null;size:255" json:"employee_name"`
	WorkHours     float64        `gorm:"not null;type:decimal(5,2)" json:"work_hours"`
	HourlyRate    float64        `gorm:"not null;type:decimal(8,2)" json:"hourly_rate"`
	Department    string         `gorm:"not null;size:100" json:"department"`
	IsDirectLabor bool           `gorm:"not null;default:true" json:"is_direct_labor"`
	WorkDate      time.Time      `gorm:"not null;type:date" json:"work_date"`
	CreatedAt     time.Time      `json:"created_at"`
	UpdatedAt     time.Time      `json:"updated_at"`
	DeletedAt     gorm.DeletedAt `gorm:"index" json:"-"`
}

// TableName GORMのテーブル名を指定
func (Labor) TableName() string {
	return "factory_labors"
}

func (l *Labor) CalculateTotalAmount() float64 {
	return l.WorkHours * l.HourlyRate
}

func (l *Labor) IsValidForCalculation() bool {
	return l.WorkHours > 0 && l.HourlyRate > 0 && l.EmployeeID != ""
}

func (l *Labor) IsOvertime() bool {
	return l.WorkHours > 8.0 // 8時間を超える場合は残業
}

func (l *Labor) CalculateOvertimePay(overtimeRate float64) float64 {
	if !l.IsOvertime() {
		return 0
	}
	overtimeHours := l.WorkHours - 8.0
	return overtimeHours * l.HourlyRate * overtimeRate
}
