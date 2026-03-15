import React from 'react';
import { PART_MODELS } from '../utils/helpers';

function ItemRow({ index, item, onChange, onRemove }) {
  const getPart = () => {
    if (item.part === 'تيل فرامل') return 'تيل فرامل';
    if (item.part === 'ديسك') return 'ديسك';
    if (item.part === 'اسطوانة') return 'اسطوانة';
    return '';
  };

  return (
    <div style={{
      padding: '12px',
      background: 'var(--surface2)',
      borderRadius: '8px',
      marginBottom: '10px',
      border: '1px solid var(--border)'
    }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
        gap: '10px',
        marginBottom: '10px'
      }}>
        {/* نوع المنتج */}
        <div className="field">
          <label style={{ fontSize: '12px' }}>نوع</label>
          <select 
            value={item.part || ''}
            onChange={(e) => onChange('part', e.target.value)}
          >
            <option value="">اختر نوع</option>
            <option value="تيل فرامل">تيل فرامل</option>
            <option value="ديسك">ديسك</option>
            <option value="اسطوانة">اسطوانة</option>
          </select>
        </div>

        {/* الموديل (للـ disk و cylinder فقط) */}
        {(item.part === 'ديسك' || item.part === 'اسطوانة') && (
          <div className="field">
            <label style={{ fontSize: '12px' }}>موديل</label>
            <select 
              value={item.model || ''}
              onChange={(e) => onChange('model', e.target.value)}
            >
              <option value="">اختر موديل</option>
              {item.part === 'ديسك' && PART_MODELS['ديسك']?.map((m, i) => (
                <option key={i} value={m}>{m}</option>
              ))}
              {item.part === 'اسطوانة' && PART_MODELS['اسطوانة']?.map((m, i) => (
                <option key={i} value={m}>{m}</option>
              ))}
            </select>
          </div>
        )}

        {/* العدد/الكمية - ✅ هنا المشكلة */}
        <div className="field">
          <label style={{ fontSize: '12px' }}>عدد</label>
          <select 
            value={item.count || ''}  // ✅ تأكد من value
            onChange={(e) => onChange('count', e.target.value)}
          >
            <option value="">اختر</option>
            {item.part === 'تيل فرامل' && (
              <>
                <option value="لقمة">لقمة</option>
                <option value="عجلة">عجلة</option>
                <option value="3 لقم">3 لقم</option>
                <option value="4 لقم">4 لقم</option>
                <option value="طقم">طقم</option>
              </>
            )}
            {(item.part === 'ديسك' || item.part === 'اسطوانة') && (
              <>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="4">4</option>
                <option value="طقم">طقم</option>
              </>
            )}
          </select>
        </div>

        {/* الحجم (للـ pads فقط) */}
        {item.part === 'تيل فرامل' && (
          <div className="field">
            <label style={{ fontSize: '12px' }}>حجم</label>
            <select 
              value={item.size || ''}
              onChange={(e) => onChange('size', e.target.value)}
            >
              <option value="">اختر حجم</option>
              <option value="3 بوصة">3 بوصة</option>
              <option value="4 بوصة">4 بوصة</option>
              <option value="5 بوصة">5 بوصة</option>
            </select>
          </div>
        )}

        {/* السمك (للـ pads فقط) */}
        {item.part === 'تيل فرامل' && (
          <div className="field">
            <label style={{ fontSize: '12px' }}>سمك</label>
            <select 
              value={item.thickness || ''}
              onChange={(e) => onChange('thickness', e.target.value)}
            >
              <option value="">اختر سمك</option>
              <option value="8 مللي">8 مللي</option>
              <option value="9 مللي">9 مللي</option>
              <option value="10 مللي">10 مللي</option>
              <option value="12 مللي">12 مللي</option>
            </select>
          </div>
        )}

        {/* النوع (للـ pads فقط) */}
        {item.part === 'تيل فرامل' && (
          <div className="field">
            <label style={{ fontSize: '12px' }}>نوع</label>
            <select 
              value={item.type || ''}
              onChange={(e) => onChange('type', e.target.value)}
            >
              <option value="">اختر نوع</option>
              <option value="تركي">تركي</option>
              <option value="هندي">هندي</option>
              <option value="Star">Star</option>
              <option value="دايون">دايون</option>
            </select>
          </div>
        )}

        {/* السعر */}
        <div className="field">
          <label style={{ fontSize: '12px' }}>سعر الوحدة</label>
          <input 
            type="number"
            min="0"
            placeholder="0"
            value={item.unitPrice || ''}
            onChange={(e) => onChange('unitPrice', e.target.value)}
          />
        </div>

        {/* الكمية */}
        <div className="field">
          <label style={{ fontSize: '12px' }}>الكمية</label>
          <input 
            type="number"
            min="1"
            placeholder="1"
            value={item.qty || 1}
            onChange={(e) => onChange('qty', e.target.value)}
          />
        </div>
      </div>

      {/* جاب المعادن (القديم) */}
      {item.part === 'تيل فرامل' && (
        <div style={{ marginBottom: '10px' }}>
          <label style={{ fontSize: '12px', marginRight: '10px' }}>جاب المعادن</label>
          <select 
            value={item.oldmetal || ''}
            onChange={(e) => onChange('oldmetal', e.target.value)}
          >
            <option value="">اختر</option>
            <option value="جاب الكل">جاب الكل</option>
            <option value="جاب جزء">جاب جزء</option>
            <option value="مجابش">مجابش</option>
          </select>
        </div>
      )}

      {/* زر الحذف */}
      <button
        type="button"
        onClick={onRemove}
        style={{
          padding: '6px 12px',
          background: 'var(--danger)',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '12px'
        }}
      >
        ✕ حذف الصنف
      </button>
    </div>
  );
}

export default ItemRow;