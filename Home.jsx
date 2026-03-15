import React, { useState, useEffect } from 'react';
import JobForm from '../components/JobForm';
import JobsList from '../components/JobsList';
import Stats from '../components/Stats';
import DebtorsList from '../components/DebtorsList';
import { useFirestoreDB } from '../hooks/useFirestoreDB';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase-config';

function Home({ jobs, customers, onLoadData }) {
  const [editingJob, setEditingJob] = useState(null);
  const { addDoc, updateDocField, deleteDocField } = useFirestoreDB();

  // ✅ إضافة عملية جديدة
  const handleAddJob = async (jobData) => {
    try {
      if (editingJob) {
        // ✅ تحديث عملية موجودة
        await updateDocField('jobs', editingJob.id, jobData);
        setEditingJob(null);
        alert('✓ تم تحديث العملية بنجاح');
      } else {
        // ✅ إضافة عملية جديدة
        const jobId = await addDoc('jobs', jobData);
        alert('✓ تم إضافة العملية بنجاح');
      }
      
      // ✅ تحديث البيانات
      if (onLoadData) {
        await onLoadData();
      }
    } catch (error) {
      console.error('Error adding/updating job:', error);
      alert('❌ خطأ: ' + error.message);
    }
  };

  // ✅ إضافة عميل جديد
  const handleAddCustomer = async (customerData) => {
    try {
      await addDoc('customers', customerData);
      alert('✓ تم إضافة العميل بنجاح');
      
      if (onLoadData) {
        await onLoadData();
      }
    } catch (error) {
      console.error('Error adding customer:', error);
      alert('❌ خطأ: ' + error.message);
    }
  };

  // ✅ حذف عملية
  const handleDeleteJob = async (jobId) => {
    if (window.confirm('هل أنت متأكد من حذف هذه العملية؟')) {
      try {
        await deleteDocField('jobs', jobId);
        alert('✓ تم حذف العملية بنجاح');
        
        if (onLoadData) {
          await onLoadData();
        }
      } catch (error) {
        console.error('Error deleting job:', error);
        alert('❌ خطأ: ' + error.message);
      }
    }
  };

  // ✅ تعديل عملية
  const handleEditJob = (job) => {
    setEditingJob(job);
    window.scrollTo(0, 0);
  };

  // ✅ إلغاء التعديل
  const handleCancelEdit = () => {
    setEditingJob(null);
  };

  // ✅ تحديث حالة الدفع
// ✅ تحديث حالة الدفع
const handleMarkPaid = async (jobId, job) => {
  try {
    console.log('Marking paid:', jobId, job);
    
    const updatedJob = {
      ...job,
      paid: job.price,
      remaining: 0,
      payment: 'full',
      // ✅ تأكد من إرسال البيانات الأساسية
      customer: job.customer,
      customerId: job.customerId,
      items: job.items || [],
      price: job.price,
      note: job.note || '',
      date: job.date
    };
    
    console.log('Updated job data:', updatedJob);
    
    await updateDocField('jobs', jobId, updatedJob);
    alert('✓ تم تحديث حالة الدفع');
    
    if (onLoadData) {
      await onLoadData();
    }
  } catch (error) {
    console.error('Error updating payment:', error);
    alert('❌ خطأ: ' + error.message);
  }
};

  return (
    <div>
      {/* الإحصائيات */}
      <Stats jobs={jobs} />

      {/* نموذج إضافة/تعديل عملية */}
      <div className="card">
        <div className="card-title">
          {editingJob ? '✏️ تعديل العملية' : '➕ عملية جديدة'}
        </div>
        <JobForm
          customers={customers}
          onAddJob={handleAddJob}
          onAddCustomer={handleAddCustomer}
          editingJob={editingJob}
          onCancelEdit={handleCancelEdit}
        />
      </div>

      {/* قائمة العمليات */}
      <div className="card">
        <div className="card-title">📋 العمليات</div>
        <JobsList
          jobs={jobs}
          onDeleteJob={handleDeleteJob}
          onUpdateJob={handleEditJob}
          onOpenProfile={() => {}}
          onMarkPaid={(job) => handleMarkPaid(job.id, job)}
          onEdit={handleEditJob}
        />
      </div>

      {/* قائمة المديونين */}
      <div className="card">
        <div className="card-title">⚠️ المديونين</div>
        <DebtorsList
          jobs={jobs}
          customers={customers}
          onOpenProfile={() => {}}
        />
      </div>
    </div>
  );
}

export default Home;