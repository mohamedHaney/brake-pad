// utils/helpers.js

export const shortId = (id) => (id || '').slice(-5);

export const initials = (name) => 
  (name || '?')
    .trim()
    .split(' ')
    .map(w => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

export const stBadge = (job) => {
  if (job.remaining === 0) 
    return { label: 'مدفوع', className: 'bg', dot: 'green' };
  if (job.paid > 0) 
    return { label: 'جزء', className: 'by', dot: 'yellow' };
  return { label: 'لم يدفع', className: 'br', dot: 'red' };
};

export const calcPay = (paymentMethod, total, paymentValue) => {
  if (paymentMethod === 'full') 
    return { paid: total, remaining: 0 };
  if (paymentMethod === 'part') 
    return { paid: paymentValue, remaining: total - paymentValue };
  return { paid: 0, remaining: total };
};

export const PART_MODELS = {
  'ديسك': ['105', '112', '102', 'متسوبيشي'],
  'اسطوانة': ['112 ناعمة', '115 خشنة']
};

export const getItemPrice = (item) => {
  if (item.price != null) return item.price;
  return (item.unitPrice || 0) * (item.qty || 1);
};

export const calculateTotal = (items) => {
  return (items || []).reduce((sum, item) => sum + getItemPrice(item), 0);
};

export const formatCurrency = (value) => {
  return value.toLocaleString('ar-EG') + ' ج';
};

export const getDateArabic = (date) => {
  if (!date) return new Date().toLocaleDateString('ar-EG');
  return new Date(date).toLocaleDateString('ar-EG');
};
