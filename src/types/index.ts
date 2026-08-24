export interface RiskItem {
  id: string;
  assetName: string;
  likelihood: number; // Skala 1 - 5
  impact: number;     // Skala 1 - 5
  managerName: string;
  status: 'Draft' | 'Submitted' | 'Reviewed';
  dateSubmitted: string;
}

export interface DashboardStats {
  totalAssets: number;
  criticalRisks: number;
  unmanagedRisks: number;
}