// components/JobForm.jsx
import React, { useState, useEffect } from 'react';
import ItemRow from './ItemRow';
import Autocomplete from './Autocomplete';
import { calculateTotal, calcPay } from '../utils/helpers';

function JobForm({ customers, onAddJob, onAddCustomer, editingJob, onCancelEdit }) {
  const [customerInput, setCustomerInput] = useState('');
  const [selectedCustomerId, setSelectedCustomerId] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [paymentValue, setPaymentValue] = useState('');
  const [jobNote, setJobNote] = useState('');
  const [items, setItems] = useState([]);
  const [acVisible, setAcVisible] = useState(false);

  useEffect(() => {
    if (editingJob) {
      setCustomerInput(editingJob.customer);
      setSelectedCustomerId(editingJob.customerId);
      setPaymentMethod(editingJob.payment);
      setPaymentValue(editingJob.paid);
      setJobNote(editingJob.note || '');
      setItems(editingJob.items || []);
    } else {
      resetForm();
    }
  }, [editingJob]);

  const resetForm = () => {
    setCustomerInput('');
    setSelectedCustomerId(null);
    setPaymentMethod('');
    setPaymentValue('');
    setJobNote('');
    setItems([{}]);
  };

  const handleAddItem = () => {
    setItems([...items, {}]);
  };

  const handleRemoveItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const handleItemChange = (index, field, value) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };
    setItems(newItems);
  };

  // ✅ التحقق من البيانات الصحيح
  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ تحقق من العميل
    if (!customerInput.trim() || !selectedCustomerId) {
      alert('⚠️ اختر العميل أولاً');
      return;
    }

    // ✅ تحقق من طريقة الدفع
    if (!paymentMethod) {
      alert('⚠️ اختر طريقة الدفع');
      return;
    }

    // ✅ تحقق من الأصناف
    if (!items.length) {
      alert('⚠️ أضف صنف واحد على الأقل');
      return;
    }

    // ✅ تحقق من أن كل صنف فيه البيانات المطلوبة
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      
      // يجب يكون فيه: part, count, unitPrice
      if (!item.part) {
        alert(`⚠️ الصنف ${i + 1}: اختر نوع المنتج`);
        return;
      }
      
      if (!item.count) {
        alert(`⚠️ الصنف ${i + 1}: اختر العدد/الكمية`);
        return;
      }
      
      if (!item.unitPrice || item.unitPrice <= 0) {
        alert(`⚠️ الصنف ${i + 1}: أدخل السعر`);
        return;
      }

      // ✅ التحقق من الحقول الإضافية حسب نوع الصنف
      if (item.part === 'تيل فرامل') {
        // للـ pads: size و thickness و type اختياري
        // لكن count و unitPrice إجباري (تم التحقق منه فوق)
        if (!item.count) {
          alert(`⚠️ الصنف ${i + 1}: أدخل العدد (لقمة/عجلة/طقم)`);
          return;
        }
      } else if (item.part === 'ديسك' || item.part === 'اسطوانة') {
        // للـ disk و cylinder: model إجباري
        if (!item.model) {
          alert(`⚠️ الصنف ${i + 1}: اختر الموديل`);
          return;
        }
      }
    }

    // ✅ كل شيء تمام - أكمل
    const total = calculateTotal(items);
    const { paid, remaining } = calcPay(paymentMethod, total, parseFloat(paymentValue) || 0);

    const today = new Date().toLocaleDateString('ar-EG');

    const jobData = {
      customer: customerInput.trim(),
      customerId: selectedCustomerId,
      items,
      price: total,
      paid,
      remaining,
      payment: paymentMethod,
      note: jobNote,
      date: today
    };

try {
  console.log('Submitting job:', jobData);
  await onAddJob(jobData);
  resetForm();
  // ✅ لا تضيف alert هنا - Home.jsx بتعالجها
} catch (error) {
  console.error('Error:', error);
  alert('❌ حدث خطأ: ' + error.message);
}
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="fg2">
        <div className="field">
          <label>اسم العميل</label>
          <Autocomplete 
            customers={Object.values(customers)}
            value={customerInput}
            onChange={setCustomerInput}
            onSelectCustomer={(cust) => {
              setSelectedCustomerId(cust.id);
              setCustomerInput(cust.name);
            }}
            onAddNewCustomer={(name) => {
              const newCust = { id: `C${Date.now()}`, name };
              onAddCustomer(newCust);
              setSelectedCustomerId(newCust.id);
              setCustomerInput(name);
            }}
          />
          {selectedCustomerId && (
            <div className="cid-badge">
              🪪 عميل موجود · #{selectedCustomerId.slice(-5)}
            </div>
          )}
        </div>
        <div className="field">
          <label>طريقة الدفع</label>
          <select 
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
          >
            <option value="">اختر طريقة الدفع</option>
            <option value="full">دفع كامل</option>
            <option value="part">دفع جزء</option>
            <option value="none">لم يدفع</option>
          </select>
        </div>
        {paymentMethod === 'part' && (
          <div className="field">
            <label>المبلغ المدفوع (جنيه)</label>
            <input 
              type="number"
              min="0"
              placeholder="0"
              value={paymentValue}
              onChange={(e) => setPaymentValue(e.target.value)}
            />
          </div>
        )}
      </div>

      <div className="fg3">
        <div className="field" style={{ gridColumn: '1/-1' }}>
          <label>📝 ملاحظات على العملية</label>
          <textarea 
            placeholder="أي ملاحظات إضافية ..."
            value={jobNote}
            onChange={(e) => setJobNote(e.target.value)}
          />
        </div>
      </div>

      <div className="items-box">
        <div style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '8px' }}>
          الأصناف
        </div>
        {items.map((item, idx) => (
          <ItemRow 
            key={idx}
            index={idx}
            item={item}
            onChange={(field, value) => handleItemChange(idx, field, value)}
            onRemove={() => handleRemoveItem(idx)}
          />
        ))}
        <button 
          type="button"
          className="btn-add-item"
          onClick={handleAddItem}
        >
          + إضافة صنف
        </button>
      </div>

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: '12px',
        padding: '10px 14px',
        background: 'var(--surface2)',
        borderRadius: '8px',
        border: '1px solid var(--border)'
      }}>
        <span style={{ fontSize: '13px', color: 'var(--muted)' }}>إجمالي الأصناف</span>
        <span style={{ fontSize: '16px', fontWeight: '700', color: 'var(--warning)' }}>
          {calculateTotal(items).toLocaleString()} ج
        </span>
      </div>

      <div className="btn-row">
        <button type="submit" className="btn btn-p">
          + إضافة العملية
        </button>
        {editingJob && (
          <button 
            type="button"
            className="btn btn-c"
            onClick={() => {
              onCancelEdit();
              resetForm();
            }}
          >
            إلغاء
          </button>
        )}
      </div>
    </form>
  );
}

export default JobForm;