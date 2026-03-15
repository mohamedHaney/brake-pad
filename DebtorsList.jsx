// components/DebtorsList.jsx
import React from 'react';
import { shortId } from '../utils/helpers';

function DebtorsList({ jobs, customers, onOpenProfile }) {
  const debtors = {};

  jobs.forEach(job => {
    if (job.remaining > 0) {
      const key = job.customerId || job.customer;
      if (!debtors[key]) {
        debtors[key] = {
          id: job.customerId,
          name: job.customer,
          totalDebt: 0,
          count: 0
        };
      }
      debtors[key].totalDebt += job.remaining;
      debtors[key].count++;
    }
  });

  const debtorsList = Object.values(debtors).sort((a, b) => b.totalDebt - a.totalDebt);

  if (!debtorsList.length) {
    return <div className="empty">لا يوجد مديونين 🎉</div>;
  }

  return (
    <div style={{ overflowX: 'auto' }}>
      <table>
        <thead>
          <tr>
            <th>العميل</th>
            <th>عدد العمليات</th>
            <th>إجمالي المديونية</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {debtorsList.map(debtor => (
            <tr key={debtor.id || debtor.name}>
              <td 
                style={{ fontWeight: '600', cursor: 'pointer' }}
                onClick={() => debtor.id && onOpenProfile(debtor.id)}
              >
                {debtor.name}
                {debtor.id && (
                  <span style={{ fontSize: '11px', color: 'var(--muted)', marginRight: '6px' }}>
                    #{shortId(debtor.id)}
                  </span>
                )}
              </td>
              <td style={{ color: 'var(--muted)' }}>{debtor.count} عملية</td>
              <td style={{ color: 'var(--danger)', fontWeight: '700' }}>
                {debtor.totalDebt.toLocaleString()} جنيه
              </td>
              <td>
                {debtor.id && (
                  <button 
                    className="bsm bp"
                    onClick={() => onOpenProfile(debtor.id)}
                  >
                    بروفايل
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DebtorsList;
