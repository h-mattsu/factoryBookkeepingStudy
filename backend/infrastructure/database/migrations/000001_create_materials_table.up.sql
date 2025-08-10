CREATE TABLE factory_materials (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    unit VARCHAR(50) NOT NULL,
    unit_price DECIMAL(10,2) NOT NULL CHECK (unit_price > 0),
    quantity DECIMAL(10,3) NOT NULL CHECK (quantity > 0),
    purchase_date TIMESTAMP NOT NULL,
    department VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP
);

CREATE INDEX idx_factory_materials_purchase_date ON factory_materials(purchase_date);
CREATE INDEX idx_factory_materials_department ON factory_materials(department);
CREATE INDEX idx_factory_materials_deleted_at ON factory_materials(deleted_at);
