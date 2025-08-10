package entities

import (
	"time"

	"gorm.io/gorm"
)

type CostCalculationSheet struct {
	ID                uint           `gorm:"primaryKey" json:"id"`
	ProductID         string         `gorm:"not null;size:100;index" json:"product_id"`
	ProductName       string         `gorm:"not null;size:255" json:"product_name"`
	CalculationMethod string         `gorm:"not null;size:50" json:"calculation_method"` // individual, process, standard
	Materials         []Material     `gorm:"many2many:factory_sheet_materials;" json:"materials"`
	Labors            []Labor        `gorm:"many2many:factory_sheet_labors;" json:"labors"`
	OverheadCosts     []OverheadCost `gorm:"many2many:factory_sheet_overheads;" json:"overhead_costs"`
	ProductionQty     float64        `gorm:"not null;type:decimal(10,3)" json:"production_qty"`
	CalculatedAt      time.Time      `gorm:"not null" json:"calculated_at"`
	CreatedAt         time.Time      `json:"created_at"`
	UpdatedAt         time.Time      `json:"updated_at"`
	DeletedAt         gorm.DeletedAt `gorm:"index" json:"-"`
}

// TableName GORMのテーブル名を指定
func (CostCalculationSheet) TableName() string {
	return "factory_cost_calculation_sheets"
}

// 原価計算結果
type CostCalculationResult struct {
	TotalMaterialCost float64                `json:"total_material_cost"`
	TotalLaborCost    float64                `json:"total_labor_cost"`
	TotalOverheadCost float64                `json:"total_overhead_cost"`
	TotalCost         float64                `json:"total_cost"`
	UnitCost          float64                `json:"unit_cost"`
	ProductionQty     float64                `json:"production_qty"`
	Details           map[string]interface{} `json:"details"`
}

func (s *CostCalculationSheet) CalculateTotalCosts() *CostCalculationResult {
	result := &CostCalculationResult{
		ProductionQty: s.ProductionQty,
		Details:       make(map[string]interface{}),
	}

	// 材料費計算
	materialDetails := make([]map[string]interface{}, 0)
	for _, material := range s.Materials {
		cost := material.CalculateTotalAmount()
		result.TotalMaterialCost += cost
		materialDetails = append(materialDetails, map[string]interface{}{
			"name":        material.Name,
			"quantity":    material.Quantity,
			"unit_price":  material.UnitPrice,
			"total_cost":  cost,
			"department":  material.Department,
		})
	}

	// 労務費計算
	laborDetails := make([]map[string]interface{}, 0)
	for _, labor := range s.Labors {
		cost := labor.CalculateTotalAmount()
		result.TotalLaborCost += cost
		laborDetails = append(laborDetails, map[string]interface{}{
			"employee_id":     labor.EmployeeID,
			"employee_name":   labor.EmployeeName,
			"work_hours":      labor.WorkHours,
			"hourly_rate":     labor.HourlyRate,
			"total_cost":      cost,
			"is_direct_labor": labor.IsDirectLabor,
			"department":      labor.Department,
		})
	}

	// 間接費計算
	overheadDetails := make([]map[string]interface{}, 0)
	for _, overhead := range s.OverheadCosts {
		result.TotalOverheadCost += overhead.Amount
		overheadDetails = append(overheadDetails, map[string]interface{}{
			"category":        overhead.Category,
			"amount":          overhead.Amount,
			"allocation_base": overhead.AllocationBase,
			"department":      overhead.Department,
		})
	}

	result.TotalCost = result.TotalMaterialCost + result.TotalLaborCost + result.TotalOverheadCost

	if s.ProductionQty > 0 {
		result.UnitCost = result.TotalCost / s.ProductionQty
	}

	result.Details["materials"] = materialDetails
	result.Details["labors"] = laborDetails
	result.Details["overheads"] = overheadDetails

	return result
}

func (s *CostCalculationSheet) IsValidForCalculation() bool {
	return s.ProductID != "" && s.ProductName != "" && s.ProductionQty > 0
}

// 計算方法の定数
const (
	CalculationMethodIndividual = "individual"
	CalculationMethodProcess    = "process"
	CalculationMethodStandard   = "standard"
)
