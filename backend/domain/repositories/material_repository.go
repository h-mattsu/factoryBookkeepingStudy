package repositories

import (
	"context"
	"time"

	"factory-bookkeeping/domain/entities"
)

type MaterialRepository interface {
	Create(ctx context.Context, material *entities.Material) error
	GetByID(ctx context.Context, id uint) (*entities.Material, error)
	GetAll(ctx context.Context, filters map[string]interface{}) ([]*entities.Material, error)
	Update(ctx context.Context, material *entities.Material) error
	Delete(ctx context.Context, id uint) error
	GetByFIFO(ctx context.Context, materialName string) ([]*entities.Material, error)
	GetByDepartment(ctx context.Context, department string) ([]*entities.Material, error)
	GetByDateRange(ctx context.Context, startDate, endDate time.Time) ([]*entities.Material, error)
}
