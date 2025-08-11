import { Material } from './material.model';
import { Labor } from './labor.model';
import { OverheadCost } from './overhead.model';

export interface CostCalculationSheet {
  id?: number;
  product_id: string;
  product_name: string;
  calculation_method: 'individual' | 'process' | 'standard';
  materials: Material[];
  labors: Labor[];
  overhead_costs: OverheadCost[];
  production_qty: number;
  calculated_at?: Date;
  created_at?: Date;
  updated_at?: Date;
}

export interface CostCalculationResult {
  total_material_cost: number;
  total_labor_cost: number;
  total_overhead_cost: number;
  total_cost: number;
  unit_cost: number;
  production_qty: number;
  details: {
    materials: MaterialDetail[];
    labors: LaborDetail[];
    overheads: OverheadDetail[];
  };
}

export interface MaterialDetail {
  name: string;
  quantity: number;
  unit_price: number;
  total_cost: number;
  department: string;
}

export interface LaborDetail {
  employee_id: string;
  employee_name: string;
  work_hours: number;
  hourly_rate: number;
  total_cost: number;
  is_direct_labor: boolean;
  department: string;
}

export interface OverheadDetail {
  category: string;
  amount: number;
  allocation_base: string;
  department: string;
}

export interface CostCalculationRequest {
  product_id: string;
  product_name: string;
  calculation_method: 'individual' | 'process' | 'standard';
  production_qty: number;
}
