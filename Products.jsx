import React from 'react';

function Products() {
  return (
    <div className="card">
      <div className="card-title">🏪 منتجاتنا</div>
      
      <div style={{ padding: '20px' }}>
        <h2>نرحب بك في ورشة تيل الفرامل!</h2>
        <p>نحن متخصصون في تصليح و بيع الأجزاء التالية:</p>
        
        <div style={{ marginTop: '20px' }}>
          <h3>🛠️ الخدمات:</h3>
          <ul style={{ direction: 'rtl', textAlign: 'right' }}>
            <li>تيل الفرامل - جودة عالية</li>
            <li>ديسك الفرامل - جميع الأنواع</li>
            <li>اسطوانة الفرامل</li>
            <li>صيانة شاملة للفرامل</li>
          </ul>
        </div>

        <div style={{ marginTop: '20px' }}>
          <h3>💰 الأسعار:</h3>
          <table style={{ width: '100%', textAlign: 'right', direction: 'rtl' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--border)' }}>
                <th>المنتج</th>
                <th>السعر</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>تيل الفرامل (الزوج)</td>
                <td>150 ج</td>
              </tr>
              <tr>
                <td>ديسك الفرامل</td>
                <td>200 ج</td>
              </tr>
              <tr>
                <td>اسطوانة الفرامل</td>
                <td>180 ج</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div style={{ 
          marginTop: '30px', 
          padding: '20px', 
          background: 'var(--surface2)',
          borderRadius: '8px',
          textAlign: 'center'
        }}>
          <p>للحصول على المزيد من الخدمات والمميزات</p>
          <p style={{ fontSize: '18px', fontWeight: 'bold', color: 'var(--accent)' }}>
            يرجى تسجيل الدخول أو إنشاء حساب
          </p>
        </div>
      </div>
    </div>
  );
}

export default Products;