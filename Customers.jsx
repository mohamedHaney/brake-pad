// pages/Customers.jsx
import React from 'react';
import { initials } from '../utils/helpers';

function Customers({ customers, jobs, onOpenProfile }) {
  const customerList = Object.values(customers);

  if (!customerList.length) {
    return (
      <div className="card">
        <div className="card-title">كل العملاء</div>
        <div className="empty">لا يوجد عملاء مسجلين بعد</div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-title">كل العملاء</div>
      <div className="customers-grid">
        {customerList.map(customer => {
          const customerJobs = jobs.filter(j => j.customerId === customer.id);
          const totalSpent = customerJobs.reduce((sum, j) => sum + (j.price || 0), 0);
          const totalDebt = customerJobs.reduce((sum, j) => sum + (j.remaining || 0), 0);

          return (
            <div 
              key={customer.id}
              className="cust-card"
              onClick={() => onOpenProfile(customer.id)}
            >
              <div className="cust-avatar">{initials(customer.name)}</div>
              <div className="cust-name">{customer.name}</div>
              <div className="cust-meta">
                {customerJobs.length} عملية · {totalSpent.toLocaleString()} ج
              </div>
              {totalDebt > 0 ? (
                <div className="cust-debt">متبقي: {totalDebt.toLocaleString()} ج</div>
              ) : (
                <div style={{ fontSize: '12px', color: 'var(--success)', marginTop: '4px' }}>
                  ✓ مسدد بالكامل
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Customers;
