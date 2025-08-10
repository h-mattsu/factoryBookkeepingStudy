CREATE TABLE factory_overhead_costs (
    id SERIAL PRIMARY KEY,
    category VARCHAR(100) NOT NULL,
    amount DECIMAL(12,2) NOT NULL CHECK (amount > 0),
    allocation_base VARCHAR(100) NOT NULL,
    department VARCHAR(100) NOT NULL,
    period DATE NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP
);

CREATE INDEX idx_factory_overhead_costs_category ON factory_overhead_costs(category);
CREATE INDEX idx_factory_overhead_costs_period ON factory_overhead_costs(period);
CREATE INDEX idx_factory_overhead_costs_department ON factory_overhead_costs(department);
CREATE INDEX idx_factory_overhead_costs_deleted_at ON factory_overhead_costs(deleted_at);
