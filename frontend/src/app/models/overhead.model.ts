export interface OverheadCost {
  id?: number;
  category: string;
  amount: number;
  allocation_base: string;
  department: string;
  product_id: string;
  created_at?: Date;
  updated_at?: Date;
}

export interface OverheadCostRequest {
  category: string;
  amount: number;
  allocation_base: string;
  department: string;
  product_id: string;
}

export interface OverheadAllocation {
  overhead: OverheadCost;
  allocated_amount: number;
  allocation_rate: number;
}
