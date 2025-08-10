CREATE TABLE factory_cost_calculation_sheets (
    id SERIAL PRIMARY KEY,
    product_id VARCHAR(100) NOT NULL,
    product_name VARCHAR(255) NOT NULL,
    calculation_method VARCHAR(50) NOT NULL CHECK (calculation_method IN ('individual', 'process', 'standard')),
    production_qty DECIMAL(10,3) NOT NULL CHECK (production_qty > 0),
    calculated_at TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP
);

-- 中間テーブル: 原価計算書と材料費の関連
CREATE TABLE factory_sheet_materials (
    cost_calculation_sheet_id INTEGER REFERENCES factory_cost_calculation_sheets(id) ON DELETE CASCADE,
    material_id INTEGER REFERENCES factory_materials(id) ON DELETE CASCADE,
    PRIMARY KEY (cost_calculation_sheet_id, material_id)
);

-- 中間テーブル: 原価計算書と労務費の関連
CREATE TABLE factory_sheet_labors (
    cost_calculation_sheet_id INTEGER REFERENCES factory_cost_calculation_sheets(id) ON DELETE CASCADE,
    labor_id INTEGER REFERENCES factory_labors(id) ON DELETE CASCADE,
    PRIMARY KEY (cost_calculation_sheet_id, labor_id)
);

-- 中間テーブル: 原価計算書と製造間接費の関連
CREATE TABLE factory_sheet_overheads (
    cost_calculation_sheet_id INTEGER REFERENCES factory_cost_calculation_sheets(id) ON DELETE CASCADE,
    overhead_cost_id INTEGER REFERENCES factory_overhead_costs(id) ON DELETE CASCADE,
    PRIMARY KEY (cost_calculation_sheet_id, overhead_cost_id)
);

-- インデックス作成
CREATE INDEX idx_factory_cost_calculation_sheets_product_id ON factory_cost_calculation_sheets(product_id);
CREATE INDEX idx_factory_cost_calculation_sheets_calculated_at ON factory_cost_calculation_sheets(calculated_at);
CREATE INDEX idx_factory_cost_calculation_sheets_deleted_at ON factory_cost_calculation_sheets(deleted_at);
