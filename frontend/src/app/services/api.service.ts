import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Material, MaterialRequest } from '../models/material.model';
import { Labor, LaborRequest } from '../models/labor.model';
import { OverheadCost, OverheadCostRequest } from '../models/overhead.model';
import { CostCalculationSheet, CostCalculationResult, CostCalculationRequest } from '../models/cost-calculation.model';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'http://localhost:8080/api/v1';

  constructor(private http: HttpClient) {}

  // システム情報
  getSystemInfo(): Observable<any> {
    return this.http.get(`${this.baseUrl}/public/info`);
  }

  // 材料費 API
  getMaterials(): Observable<Material[]> {
    return this.http.get<Material[]>(`${this.baseUrl}/materials`);
  }

  createMaterial(material: MaterialRequest): Observable<Material> {
    return this.http.post<Material>(`${this.baseUrl}/materials`, material);
  }

  getMaterial(id: number): Observable<Material> {
    return this.http.get<Material>(`${this.baseUrl}/materials/${id}`);
  }

  updateMaterial(id: number, material: MaterialRequest): Observable<Material> {
    return this.http.put<Material>(`${this.baseUrl}/materials/${id}`, material);
  }

  deleteMaterial(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/materials/${id}`);
  }

  batchCreateMaterials(materials: MaterialRequest[]): Observable<Material[]> {
    return this.http.post<Material[]>(`${this.baseUrl}/materials/batch`, materials);
  }

  calculateFIFOCost(materialName: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/materials/fifo/${materialName}`);
  }

  // 労務費 API
  getLabors(): Observable<Labor[]> {
    return this.http.get<Labor[]>(`${this.baseUrl}/labors`);
  }

  createLabor(labor: LaborRequest): Observable<Labor> {
    return this.http.post<Labor>(`${this.baseUrl}/labors`, labor);
  }

  getLabor(id: number): Observable<Labor> {
    return this.http.get<Labor>(`${this.baseUrl}/labors/${id}`);
  }

  updateLabor(id: number, labor: LaborRequest): Observable<Labor> {
    return this.http.put<Labor>(`${this.baseUrl}/labors/${id}`, labor);
  }

  deleteLabor(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/labors/${id}`);
  }

  getLaborsByDepartment(department: string): Observable<Labor[]> {
    return this.http.get<Labor[]>(`${this.baseUrl}/labors/department/${department}`);
  }

  getLaborsByEmployee(employeeId: string): Observable<Labor[]> {
    return this.http.get<Labor[]>(`${this.baseUrl}/labors/employee/${employeeId}`);
  }

  // 製造間接費 API
  getOverheads(): Observable<OverheadCost[]> {
    return this.http.get<OverheadCost[]>(`${this.baseUrl}/overheads`);
  }

  createOverhead(overhead: OverheadCostRequest): Observable<OverheadCost> {
    return this.http.post<OverheadCost>(`${this.baseUrl}/overheads`, overhead);
  }

  getOverhead(id: number): Observable<OverheadCost> {
    return this.http.get<OverheadCost>(`${this.baseUrl}/overheads/${id}`);
  }

  updateOverhead(id: number, overhead: OverheadCostRequest): Observable<OverheadCost> {
    return this.http.put<OverheadCost>(`${this.baseUrl}/overheads/${id}`, overhead);
  }

  deleteOverhead(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/overheads/${id}`);
  }

  getOverheadsByPeriod(period: string): Observable<OverheadCost[]> {
    return this.http.get<OverheadCost[]>(`${this.baseUrl}/overheads/period/${period}`);
  }

  getOverheadsByCategory(category: string): Observable<OverheadCost[]> {
    return this.http.get<OverheadCost[]>(`${this.baseUrl}/overheads/category/${category}`);
  }

  // 原価計算 API
  getCalculationSheets(): Observable<CostCalculationSheet[]> {
    return this.http.get<CostCalculationSheet[]>(`${this.baseUrl}/calculations`);
  }

  createCalculationSheet(calculation: CostCalculationRequest): Observable<CostCalculationSheet> {
    return this.http.post<CostCalculationSheet>(`${this.baseUrl}/calculations`, calculation);
  }

  getCalculationSheet(id: number): Observable<CostCalculationSheet> {
    return this.http.get<CostCalculationSheet>(`${this.baseUrl}/calculations/${id}`);
  }

  updateCalculationSheet(id: number, calculation: CostCalculationRequest): Observable<CostCalculationSheet> {
    return this.http.put<CostCalculationSheet>(`${this.baseUrl}/calculations/${id}`, calculation);
  }

  deleteCalculationSheet(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/calculations/${id}`);
  }

  calculateCosts(id: number): Observable<CostCalculationResult> {
    return this.http.post<CostCalculationResult>(`${this.baseUrl}/calculations/${id}/calculate`, {});
  }

  getCalculationsByProduct(productId: string): Observable<CostCalculationSheet[]> {
    return this.http.get<CostCalculationSheet[]>(`${this.baseUrl}/calculations/product/${productId}`);
  }

  // レポート API
  getCostSummaryReport(params?: any): Observable<any> {
    let httpParams = new HttpParams();
    if (params) {
      Object.keys(params).forEach(key => {
        if (params[key] !== null && params[key] !== undefined) {
          httpParams = httpParams.set(key, params[key]);
        }
      });
    }
    return this.http.get(`${this.baseUrl}/reports/cost-summary`, { params: httpParams });
  }

  getVarianceAnalysisReport(params?: any): Observable<any> {
    let httpParams = new HttpParams();
    if (params) {
      Object.keys(params).forEach(key => {
        if (params[key] !== null && params[key] !== undefined) {
          httpParams = httpParams.set(key, params[key]);
        }
      });
    }
    return this.http.get(`${this.baseUrl}/reports/variance-analysis`, { params: httpParams });
  }

  getDepartmentCostReport(params?: any): Observable<any> {
    let httpParams = new HttpParams();
    if (params) {
      Object.keys(params).forEach(key => {
        if (params[key] !== null && params[key] !== undefined) {
          httpParams = httpParams.set(key, params[key]);
        }
      });
    }
    return this.http.get(`${this.baseUrl}/reports/department-costs`, { params: httpParams });
  }

  exportReport(reportType: string, format: string): Observable<Blob> {
    return this.http.post(`${this.baseUrl}/reports/export`, 
      { type: reportType, format }, 
      { responseType: 'blob' }
    );
  }
}
