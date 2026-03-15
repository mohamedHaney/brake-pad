import React, { useState } from 'react';
import { 
  signInWithPopup, 
  GoogleAuthProvider,
  signOut
} from 'firebase/auth';
import { auth, db } from '../firebase-config';
import { doc, getDoc } from 'firebase/firestore';

function Auth({ user, onAuthChange, userRole, onGoBack }) {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // تسجيل دخول بـ Google
  const handleGoogleSignIn = async () => {
    setError('');
    setLoading(true);

    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      
      const userEmail = result.user.email;
      console.log('User Email:', userEmail);
      
      try {
        // تحقق من الـ admins collection
        const adminDoc = await getDoc(doc(db, 'admins', userEmail));
        console.log('Admin Doc:', adminDoc.exists());
        
        if (!adminDoc.exists()) {
          // ليس Admin - سجل خروج
          await signOut(auth);
          setError('❌ عذراً، حسابك ليس لديه صلاحيات الوصول');
          return;
        }
        
        // ✅ دخول بنجاح
        onAuthChange();
      } catch (firestoreError) {
        console.error('Firestore Error:', firestoreError);
        onAuthChange();
      }
    } catch (err) {
      console.error('Auth Error:', err);
      if (err.code === 'auth/popup-closed-by-user') {
        setError('❌ تم إغلاق نافذة تسجيل الدخول');
      } else if (err.code === 'auth/popup-blocked') {
        setError('❌ نافذة النافذة المنبثقة محجوبة - أسمح بـ Pop-ups');
      } else {
        setError('❌ ' + err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  // تسجيل الخروج
  const handleSignOut = async () => {
    try {
      await signOut(auth);
      onAuthChange();
    } catch (err) {
      setError('❌ خطأ في تسجيل الخروج');
    }
  };

  // إذا دخل المستخدم Admin
  if (user) {
    return (
      <div className="card">
        <div className="card-title">👤 حسابك</div>
        <div style={{ padding: '20px', textAlign: 'center', direction: 'rtl' }}>
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            margin: '0 auto 15px',
            backgroundImage: `url(${user.photoURL})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}></div>
          
          <p style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '5px' }}>
            {user.displayName || 'مستخدم'}
          </p>
          
          <p style={{ fontSize: '14px', color: 'var(--muted)', marginBottom: '10px' }}>
            {user.email}
          </p>

          <p style={{ 
            fontSize: '12px', 
            color: 'var(--success)',
            background: 'rgba(34, 197, 94, 0.15)',
            padding: '5px 10px',
            borderRadius: '4px',
            marginBottom: '20px',
            display: 'inline-block'
          }}>
            ✅ مسؤول (Admin)
          </p>

          <button 
            onClick={handleSignOut}
            style={{
              padding: '10px 20px',
              background: 'var(--danger)',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '600',
              width: '100%'
            }}
          >
            🚪 تسجيل الخروج
          </button>
        </div>
      </div>
    );
  }

  // صفحة التسجيل
  return (
    <div className="card">
      <div className="card-title">🔐 تسجيل الدخول</div>

      <div style={{ padding: '20px', textAlign: 'center', direction: 'rtl' }}>
        
        {error && (
          <div style={{
            padding: '15px',
            background: 'rgba(239, 68, 68, 0.15)',
            color: 'var(--danger)',
            borderRadius: '8px',
            marginBottom: '20px',
            textAlign: 'right'
          }}>
            {error}
          </div>
        )}

        <button
          onClick={handleGoogleSignIn}
          disabled={loading}
          style={{
            width: '100%',
            padding: '15px',
            background: 'white',
            color: '#1f2937',
            border: '1px solid var(--border)',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            transition: 'all 0.3s',
            opacity: loading ? 0.7 : 1
          }}
          onMouseEnter={(e) => e.target.style.background = '#f3f4f6'}
          onMouseLeave={(e) => e.target.style.background = 'white'}
        >
          <span style={{ fontSize: '20px' }}>🔵</span>
          {loading ? '⏳ جاري الدخول...' : 'دخول بـ Google (للمسؤولين فقط)'}
        </button>

        {/* ✅ زر الرجوع */}
        {onGoBack && (
          <button
            onClick={onGoBack}
            style={{
              width: '100%',
              padding: '10px 20px',
              background: 'var(--surface2)',
              color: 'var(--accent)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '600',
              marginTop: '10px',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => e.target.style.background = 'var(--surface)'}
            onMouseLeave={(e) => e.target.style.background = 'var(--surface2)'}
          >
            ← الرجوع للصفحة الرئيسية
          </button>
        )}

        <div style={{
          marginTop: '30px',
          padding: '20px',
          background: 'var(--surface2)',
          borderRadius: '8px',
          textAlign: 'right'
        }}>
          <p style={{ marginBottom: '10px', color: 'var(--muted)', fontSize: '14px' }}>
            ℹ️ هذا الدخول مخصص للمسؤولين فقط
          </p>
          <p style={{ fontSize: '12px', color: 'var(--muted)' }}>
            إذا لم يكن لديك صلاحيات، ستظل في صفحة المنتجات
          </p>
        </div>
      </div>
    </div>
  );
}

export default Auth;