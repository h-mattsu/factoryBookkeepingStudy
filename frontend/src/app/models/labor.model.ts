export interface Labor {
  id?: number;
  employee_id: string;
  employee_name: string;
  work_hours: number;
  hourly_rate: number;
  is_direct_labor: boolean;
  department: string;
  product_id: string;
  created_at?: Date;
  updated_at?: Date;
}

export interface LaborRequest {
  employee_id: string;
  employee_name: string;
  work_hours: number;
  hourly_rate: number;
  is_direct_labor: boolean;
  department: string;
  product_id: string;
}

export interface LaborCostCalculation {
  labor: Labor;
  total_cost: number;
  cost_type: 'direct' | 'indirect';
}
