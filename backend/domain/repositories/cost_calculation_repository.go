package repositories

import (
	"context"

	"factory-bookkeeping/domain/entities"
)

type CostCalculationRepository interface {
	Create(ctx context.Context, sheet *entities.CostCalculationSheet) error
	GetByID(ctx context.Context, id uint) (*entities.CostCalculationSheet, error)
	GetAll(ctx context.Context, filters map[string]interface{}) ([]*entities.CostCalculationSheet, error)
	Update(ctx context.Context, sheet *entities.CostCalculationSheet) error
	Delete(ctx context.Context, id uint) error
	GetByProductID(ctx context.Context, productID string) ([]*entities.CostCalculationSheet, error)
	GetByCalculationMethod(ctx context.Context, method string) ([]*entities.CostCalculationSheet, error)
}
