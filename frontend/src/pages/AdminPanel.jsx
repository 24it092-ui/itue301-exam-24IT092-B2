import React from 'react';

const AdminPanel = () => {
  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <h1 className="text-4xl font-bold text-slate-800 mb-8">Admin Panel</h1>
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <p className="text-slate-600 text-lg">Welcome to the FitZone Administration Panel.</p>
        <p className="text-slate-500 mt-2">Manage trainers, schedules, and members here.</p>
        {/* Further admin features can go here */}
      </div>
    </div>
  );
};

export default AdminPanel;
