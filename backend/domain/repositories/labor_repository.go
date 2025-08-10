package repositories

import (
	"context"
	"time"

	"factory-bookkeeping/domain/entities"
)

type LaborRepository interface {
	Create(ctx context.Context, labor *entities.Labor) error
	GetByID(ctx context.Context, id uint) (*entities.Labor, error)
	GetAll(ctx context.Context, filters map[string]interface{}) ([]*entities.Labor, error)
	Update(ctx context.Context, labor *entities.Labor) error
	Delete(ctx context.Context, id uint) error
	GetByDepartment(ctx context.Context, department string) ([]*entities.Labor, error)
	GetByDateRange(ctx context.Context, startDate, endDate time.Time) ([]*entities.Labor, error)
	GetByEmployeeID(ctx context.Context, employeeID string) ([]*entities.Labor, error)
}
