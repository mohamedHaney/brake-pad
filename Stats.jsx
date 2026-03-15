// components/Stats.jsx
import React from 'react';

function Stats({ jobs = [] }) {
  const totalJobs = jobs.length;
  const totalRevenue = jobs.reduce((sum, j) => sum + (j.price || 0), 0);
  const totalPaid = jobs.reduce((sum, j) => sum + (j.paid || 0), 0);
  const totalDebt = jobs.reduce((sum, j) => sum + (j.remaining || 0), 0);

  return (
    <div className="stats">
      <div className="stat">
        <div className="stat-n blue">{totalJobs}</div>
        <div className="stat-l">إجمالي العمليات</div>
      </div>
      <div className="stat">
        <div className="stat-n green">{totalRevenue.toLocaleString()} ج</div>
        <div className="stat-l">إجمالي الإيرادات</div>
      </div>
      <div className="stat">
        <div className="stat-n yellow">{totalPaid.toLocaleString()} ج</div>
        <div className="stat-l">إجمالي المحصّل</div>
      </div>
      <div className="stat">
        <div className="stat-n red">{totalDebt.toLocaleString()} ج</div>
        <div className="stat-l">إجمالي المديونية</div>
      </div>
    </div>
  );
}

export default Stats;
