CREATE TABLE factory_labors (
    id SERIAL PRIMARY KEY,
    employee_id VARCHAR(100) NOT NULL,
    employee_name VARCHAR(255) NOT NULL,
    work_hours DECIMAL(5,2) NOT NULL CHECK (work_hours > 0),
    hourly_rate DECIMAL(8,2) NOT NULL CHECK (hourly_rate > 0),
    department VARCHAR(100) NOT NULL,
    is_direct_labor BOOLEAN NOT NULL DEFAULT TRUE,
    work_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP
);

CREATE INDEX idx_factory_labors_employee_id ON factory_labors(employee_id);
CREATE INDEX idx_factory_labors_work_date ON factory_labors(work_date);
CREATE INDEX idx_factory_labors_department ON factory_labors(department);
CREATE INDEX idx_factory_labors_deleted_at ON factory_labors(deleted_at);
