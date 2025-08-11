export interface Material {
  id?: number;
  name: string;
  type: string;
  quantity: number;
  unit_price: number;
  department: string;
  product_id: string;
  created_at?: Date;
  updated_at?: Date;
}

export interface MaterialRequest {
  name: string;
  type: string;
  quantity: number;
  unit_price: number;
  department: string;
  product_id: string;
}

export interface MaterialCostCalculation {
  material: Material;
  total_cost: number;
  calculation_method: string;
}
