import React, { type ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

const AdminLayout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="flex h-screen bg-gray-50">
      <aside className="w-64 bg-slate-900 text-white flex flex-col">
        <div className="p-4 text-2xl font-bold border-b border-slate-700">
          ISO 27005 Admin
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <a href="#" className="block p-3 rounded bg-blue-600">📊 Dashboard</a>
          <div className="p-3">
            <span className="text-sm font-bold text-slate-400">📂 MASTER DATA</span>
            <a href="#" className="block pt-2 pl-2 hover:text-blue-400">User & Divisi</a>
            <a href="#" className="block pt-2 pl-2 hover:text-blue-400">Katalog Aset</a>
            <a href="#" className="block pt-2 pl-2 hover:text-blue-400">Kamus Ancaman</a>
          </div>
          <a href="#" className="block p-3 rounded hover:bg-slate-800">📖 Risk Register</a>
        </nav>
      </aside>

      <main className="flex-1 overflow-y-auto">
        <header className="bg-white shadow-sm p-4 flex justify-between items-center">
          <h1 className="text-xl font-semibold text-gray-800">Pusat Pantauan Risiko</h1>
          <div className="flex items-center space-x-3">
            <span className="text-sm text-gray-600">Halo, Admin</span>
            <div className="w-8 h-8 rounded-full bg-blue-500"></div>
          </div>
        </header>
        
        <div className="p-6">
          {children}
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
