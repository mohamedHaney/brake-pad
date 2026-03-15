// components/JobsList.jsx
import React from 'react';
import { shortId, stBadge } from '../utils/helpers';

function JobsList({ jobs, onDeleteJob, onUpdateJob, onOpenProfile, onMarkPaid, onEdit }) {
  if (!jobs.length) {
    return <div className="empty">لا توجد عمليات مطابقة للبحث</div>;
  }

  return (
    <div style={{ overflowX: 'auto' }}>
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>العميل</th>
            <th>الأصناف</th>
            <th>ملاحظات</th>
            <th>الإجمالي</th>
            <th>المدفوع</th>
            <th>المتبقي</th>
            <th>الحالة</th>
            <th>التاريخ</th>
            <th>إجراءات</th>
          </tr>
        </thead>
        <tbody>
          {jobs.map((job, idx) => {
            const status = stBadge(job);
            return (
              <tr key={job.id}>
                <td style={{ color: 'var(--muted)' }}>{idx + 1}</td>
                <td 
                  style={{ fontWeight: '600', cursor: 'pointer' }}
                  onClick={() => onOpenProfile(job.customerId)}
                >
                  {job.customer}
                  {job.customerId && (
                    <br style={{ fontSize: '10px', color: 'var(--muted)' }} />
                  )}
                  {job.customerId && (
                    <span style={{ fontSize: '10px', color: 'var(--muted)' }}>
                      #{shortId(job.customerId)}
                    </span>
                  )}
                </td>
                <td>
                  <div className="items-list">
                    {(job.items || []).map((it, i) => (
                      <div key={i} className="il">
                        <span className="il-spec">
                          {it.part && <span className="part-tag">{it.part}</span>}
                          {it.model && <span className="part-tag" style={{ background: 'rgba(245, 158, 11, 0.15)', color: 'var(--warning)' }}>{it.model}</span>}
                          {[it.count, it.size, it.thickness, it.type].filter(Boolean).join(' · ')}
                          {it.qty && it.qty !== 1 && <span style={{ color: 'var(--accent)', fontWeight: '700' }}> ×{it.qty}</span>}
                        </span>
                        <span className="il-price">{(it.price || 0).toLocaleString()} ج</span>
                      </div>
                    ))}
                  </div>
                </td>
                <td>
                  {job.note ? (
                    <span className="note-badge" title={job.note}>📝 ملاحظة</span>
                  ) : (
                    <span style={{ color: 'var(--muted)', fontSize: '11px' }}>—</span>
                  )}
                </td>
                <td style={{ fontWeight: '700', color: 'var(--warning)' }}>
                  {(job.price || 0).toLocaleString()} ج
                </td>
                <td style={{ color: 'var(--success)' }}>
                  {(job.paid || 0).toLocaleString()} ج
                </td>
                <td style={{ color: job.remaining > 0 ? 'var(--danger)' : 'var(--muted)' }}>
                  {(job.remaining || 0).toLocaleString()} ج
                </td>
                <td>
                  <span className={`badge ${status.className}`}>{status.label}</span>
                </td>
                <td style={{ color: 'var(--muted)', fontSize: '12px' }}>{job.date}</td>
                <td>
                  <div className="abts">
                    {job.customerId && (
                      <button 
                        className="bsm bp"
                        onClick={() => onOpenProfile(job.customerId)}
                      >
                        بروفايل
                      </button>
                    )}
                    {job.remaining > 0 && (
                      <button 
                        className="bsm bpay"
                        onClick={() => {
                          const msg = job.paid > 0
                            ? `تأكيد استلام ${job.remaining.toLocaleString()} جنيه من ${job.customer}؟`
                            : `تأكيد استلام ${job.price.toLocaleString()} جنيه من ${job.customer}؟`;
                          if (window.confirm(msg)) {
                            onMarkPaid(job.id, { paid: job.price, remaining: 0, payment: 'full' });
                          }
                        }}
                      >
                        ✓ تم الدفع
                      </button>
                    )}
                    <button 
                      className="bsm be"
                      onClick={() => onEdit(job.id)}
                    >
                      تعديل
                    </button>
                    <button 
                      className="bsm bd"
                      onClick={() => {
                        if (window.confirm('تأكيد حذف هذه العملية؟')) {
                          onDeleteJob(job.id);
                        }
                      }}
                    >
                      حذف
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default JobsList;
