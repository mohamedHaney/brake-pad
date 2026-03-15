// pages/Profile.jsx
import React from 'react';
import { initials, shortId, stBadge } from '../utils/helpers';

function Profile({ customerId, customer, jobs, onGoBack, onDeleteJob, onUpdateJob, onMarkPaid }) {
  if (!customer) {
    return (
      <div className="card">
        <div className="empty">لم يتم العثور على العميل</div>
      </div>
    );
  }

  const totalJobs = jobs.length;
  const totalPrice = jobs.reduce((sum, j) => sum + (j.price || 0), 0);
  const totalPaid = jobs.reduce((sum, j) => sum + (j.paid || 0), 0);
  const totalDebt = jobs.reduce((sum, j) => sum + (j.remaining || 0), 0);

  const sortedJobs = [...jobs].reverse();

  return (
    <>
      <button className="back-btn" onClick={onGoBack}>
        ← رجوع
      </button>

      <div className="profile-header">
        <div className="profile-avatar">{initials(customer.name)}</div>
        <div>
          <div className="profile-name">{customer.name}</div>
          <div className="profile-id">
            رقم العميل: #{shortId(customerId)} · {totalJobs} عملية
          </div>
        </div>
      </div>

      <div className="profile-stats">
        <div className="p-stat">
          <div className="p-stat-n blue">{totalJobs}</div>
          <div className="p-stat-l">إجمالي العمليات</div>
        </div>
        <div className="p-stat">
          <div className="p-stat-n green">{totalPrice.toLocaleString()} ج</div>
          <div className="p-stat-l">إجمالي الفواتير</div>
        </div>
        <div className="p-stat">
          <div className="p-stat-n yellow">{totalPaid.toLocaleString()} ج</div>
          <div className="p-stat-l">إجمالي المدفوع</div>
        </div>
        <div className="p-stat">
          <div className="p-stat-n red">{totalDebt.toLocaleString()} ج</div>
          <div className="p-stat-l">إجمالي المتبقي</div>
        </div>
      </div>

      <div className="card">
        <div className="card-title">سجل العمليات</div>
        {!sortedJobs.length ? (
          <div className="empty">لا توجد عمليات لهذا العميل</div>
        ) : (
          <div>
            {sortedJobs.map((job, idx) => {
              const status = stBadge(job);
              return (
                <div key={job.id} className="t-item">
                  <div style={{ position: 'relative' }}>
                    <div className={`t-dot ${status.dot}`}></div>
                    {idx !== sortedJobs.length - 1 && <div className="t-line"></div>}
                  </div>
                  <div className="t-body">
                    <div className="t-date">
                      {job.date} · <span className={`badge ${status.className}`}>{status.label}</span>
                    </div>
                    <div className="t-items">
                      {(job.items || []).map((it, i) => {
                        const itemPrice = it.price || (it.unitPrice || 0) * (it.qty || 1);
                        return (
                          <div key={i} className="t-row">
                            <span className="t-spec">
                              {it.part && <span className="part-tag">{it.part}</span>}
                              {it.model && <span className="part-tag" style={{ background: 'rgba(245, 158, 11, 0.15)', color: 'var(--warning)' }}>{it.model}</span>}
                              {[it.count, it.size, it.thickness, it.type].filter(Boolean).join(' · ')}
                              {it.qty && it.qty !== 1 && <span style={{ color: 'var(--accent)', fontWeight: '700' }}> ×{it.qty}</span>}
                            </span>
                            <span className="t-price">{itemPrice.toLocaleString()} ج</span>
                          </div>
                        );
                      })}
                      {job.note && <div className="t-note">📝 {job.note}</div>}
                      <div className="t-footer">
                        <div>
                          <span className="t-total">الإجمالي: {(job.price || 0).toLocaleString()} ج</span>
                          {job.paid > 0 && (
                            <span style={{ color: 'var(--success)', fontSize: '12px', marginRight: '8px' }}>
                              مدفوع: {job.paid.toLocaleString()} ج
                            </span>
                          )}
                          {job.remaining > 0 && (
                            <span style={{ color: 'var(--danger)', fontSize: '12px', marginRight: '8px' }}>
                              متبقي: {job.remaining.toLocaleString()} ج
                            </span>
                          )}
                        </div>
                        <div className="t-acts">
                          {job.remaining > 0 && (
                            <button 
                              className="bsm bpay"
                              onClick={() => {
                                const msg = job.paid > 0
                                  ? `تأكيد استلام ${job.remaining.toLocaleString()} جنيه؟`
                                  : `تأكيد استلام ${job.price.toLocaleString()} جنيه؟`;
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
                            onClick={() => console.log('Edit:', job.id)}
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
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}

export default Profile;
