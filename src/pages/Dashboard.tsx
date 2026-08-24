import React, { useState, useEffect } from 'react';
import AdminLayout from '../layouts/AdminLayout';
import RiskMatrix from '../components/RiskMatrix';
import type { RiskItem, DashboardStats } from '../types/index';

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats>({ totalAssets: 0, criticalRisks: 0, unmanagedRisks: 0 });
  const [riskData, setRiskData] = useState<RiskItem[]>([]);

  useEffect(() => {
    setStats({ totalAssets: 145, criticalRisks: 5, unmanagedRisks: 12 });
    
    setRiskData([
      { id: '1', assetName: 'Server Database Utama', likelihood: 5, impact: 4, managerName: 'Budi', status: 'Submitted', dateSubmitted: '2026-08-24' },
      { id: '2', assetName: 'Aplikasi Web Portal', likelihood: 3, impact: 3, managerName: 'Siti', status: 'Reviewed', dateSubmitted: '2026-08-23' },
      { id: '3', assetName: 'Router Core', likelihood: 4, impact: 5, managerName: 'Agus', status: 'Submitted', dateSubmitted: '2026-08-24' },
    ]);
  }, []);

  return (
    <AdminLayout>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-blue-500">
          <h3 className="text-gray-500 text-sm font-semibold">Total Aset Aktif</h3>
          <p className="text-3xl font-bold text-gray-800">{stats.totalAssets}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-red-500">
          <h3 className="text-gray-500 text-sm font-semibold">Total Risiko Kritis</h3>
          <p className="text-3xl font-bold text-red-600">{stats.criticalRisks}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-orange-400">
          <h3 className="text-gray-500 text-sm font-semibold">Belum Dimanage</h3>
          <p className="text-3xl font-bold text-orange-500">{stats.unmanagedRisks}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h2 className="text-lg font-bold text-gray-800 mb-6">Peta Matriks Risiko (5x5)</h2>
          <div className="flex justify-center">
            <RiskMatrix data={riskData} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Aktivitas Penilaian Terbaru</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-600 text-sm">
                  <th className="p-3 border-b">Aset</th>
                  <th className="p-3 border-b">Manajer</th>
                  <th className="p-3 border-b">Skor (L x I)</th>
                  <th className="p-3 border-b">Status</th>
                </tr>
              </thead>
              <tbody>
                {riskData.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50 text-sm border-b">
                    <td className="p-3 font-medium text-gray-800">{item.assetName}</td>
                    <td className="p-3 text-gray-600">{item.managerName}</td>
                    <td className="p-3">
                      <span className="font-bold">{item.likelihood * item.impact}</span>
                    </td>
                    <td className="p-3">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        item.status === 'Submitted' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Dashboard;