package repositories

import (
	"context"
	"time"

	"factory-bookkeeping/domain/entities"
)

type OverheadRepository interface {
	Create(ctx context.Context, overhead *entities.OverheadCost) error
	GetByID(ctx context.Context, id uint) (*entities.OverheadCost, error)
	GetAll(ctx context.Context, filters map[string]interface{}) ([]*entities.OverheadCost, error)
	Update(ctx context.Context, overhead *entities.OverheadCost) error
	Delete(ctx context.Context, id uint) error
	GetByPeriod(ctx context.Context, period time.Time) ([]*entities.OverheadCost, error)
	GetByCategory(ctx context.Context, category string) ([]*entities.OverheadCost, error)
	GetByDepartment(ctx context.Context, department string) ([]*entities.OverheadCost, error)
}
