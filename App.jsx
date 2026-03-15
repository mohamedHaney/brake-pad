import React, { useState, useEffect, lazy, Suspense } from 'react';
import './styles/App.css';
import { auth, db } from './firebase-config';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc, collection, getDocs, query, orderBy } from 'firebase/firestore';

// Lazy Load الصفحات
const Home = lazy(() => import('./pages/Home'));
const Customers = lazy(() => import('./pages/Customers'));
const Profile = lazy(() => import('./pages/Profile'));
const Products = lazy(() => import('./pages/Products'));
const Auth = lazy(() => import('./pages/Auth'));

function App() {
  const [currentPage, setCurrentPage] = useState('products');
  const [previousPage, setPreviousPage] = useState('products');
  const [selectedCustomerId, setSelectedCustomerId] = useState(null);
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [jobs, setJobs] = useState([]);
  const [customers, setCustomers] = useState({});

  // تحقق من تسجيل الدخول
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        try {
          const adminDoc = await getDoc(doc(db, 'admins', currentUser.email));
          if (adminDoc.exists()) {
            setUser(currentUser);
            setIsAdmin(true);
            // ✅ حمّل البيانات مباشرة بعد التحقق
            loadDataImmediately();
          } else {
            await signOut(auth);
            setUser(null);
            setIsAdmin(false);
            setCurrentPage('products');
          }
        } catch (error) {
          console.error('Error:', error);
          setLoading(false);
        }
      } else {
        setUser(null);
        setIsAdmin(false);
        setLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  // ✅ تحميل البيانات فوراً عند الدخول
  const loadDataImmediately = async () => {
    try {
      setLoading(true);
      
      // حمّل الـ jobs
      const jobsSnapshot = await getDocs(
        query(collection(db, 'jobs'), orderBy('createdAt', 'desc'))
      );
      
      const jobsList = jobsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setJobs(jobsList);
      console.log('Jobs loaded:', jobsList.length);
      
      // حمّل الـ customers
      const customersSnapshot = await getDocs(collection(db, 'customers'));
      const customersMap = {};
      customersSnapshot.docs.forEach(doc => {
        customersMap[doc.id] = { id: doc.id, ...doc.data() };
      });
      setCustomers(customersMap);
      console.log('Customers loaded:', Object.keys(customersMap).length);
      
      setCurrentPage('home');  // ✅ اذهب للصفحة الرئيسية
      
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  // تحميل البيانات عند الطلب
  const loadData = async () => {
    try {
      setLoading(true);
      
      const jobsSnapshot = await getDocs(
        query(collection(db, 'jobs'), orderBy('createdAt', 'desc'))
      );
      
      const jobsList = jobsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setJobs(jobsList);
      
      const customersSnapshot = await getDocs(collection(db, 'customers'));
      const customersMap = {};
      customersSnapshot.docs.forEach(doc => {
        customersMap[doc.id] = { id: doc.id, ...doc.data() };
      });
      setCustomers(customersMap);
      
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '50px' }}>جاري التحميل...</div>;
  }

  return (
    <div className="wrap">
      <div className="header">
        <h1>🔧 ورشة تيل الفرامل</h1>
        <p>نظام إدارة العمليات والمدفوعات</p>
      </div>

      {/* Navigation - للـ Admin فقط */}
      {isAdmin && user && (
        <div className="nav">
          <button 
            className={`nav-btn ${currentPage === 'home' ? 'active' : ''}`}
            onClick={() => {
              setPreviousPage(currentPage);
              setCurrentPage('home');
            }}
          >
            🏠 الرئيسية
          </button>
          <button 
            className={`nav-btn ${currentPage === 'customers' ? 'active' : ''}`}
            onClick={() => {
              setPreviousPage(currentPage);
              setCurrentPage('customers');
            }}
          >
            👥 العملاء
          </button>
          <button 
            className={`nav-btn ${currentPage === 'auth' ? 'active' : ''}`}
            onClick={() => {
              setPreviousPage(currentPage);
              setCurrentPage('auth');
            }}
          >
            👤 حسابي
          </button>
        </div>
      )}

      {/* صفحات الزائر */}
      <Suspense fallback={<div style={{ textAlign: 'center', padding: '50px' }}>جاري التحميل...</div>}>
        {!isAdmin ? (
          <>
            {currentPage === 'products' && <Products />}
            
            {currentPage === 'products' && (
              <div className="card">
                <button 
                  onClick={() => setCurrentPage('auth')}
                  style={{
                    width: '100%',
                    padding: '12px',
                    background: 'var(--accent)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '16px',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  🔐 تسجيل الدخول (للمسؤولين)
                </button>
              </div>
            )}

            {currentPage === 'auth' && (
              <Auth 
                user={user} 
                onAuthChange={() => setCurrentPage('products')}
                onGoBack={() => setCurrentPage('products')}
              />
            )}
          </>
        ) : (
          <>
            {/* صفحات الـ Admin */}
            {currentPage === 'home' && (
              <Home 
                jobs={jobs}
                customers={customers}
                onAddJob={() => loadData()}
                onDeleteJob={() => loadData()}
                onUpdateJob={() => loadData()}
                onAddCustomer={() => loadData()}
                onOpenProfile={(id) => {
                  setSelectedCustomerId(id);
                  setPreviousPage('home');
                  setCurrentPage('profile');
                }}
                onMarkPaid={() => loadData()}
              />
            )}

            {currentPage === 'customers' && (
              <Customers 
                customers={customers}
                jobs={jobs}
                onOpenProfile={(id) => {
                  setSelectedCustomerId(id);
                  setPreviousPage('customers');
                  setCurrentPage('profile');
                }}
              />
            )}

            {currentPage === 'profile' && (
              <Profile 
                customerId={selectedCustomerId}
                customer={customers[selectedCustomerId]}
                jobs={jobs.filter(j => j.customerId === selectedCustomerId)}
                onGoBack={() => setCurrentPage(previousPage)}
                onDeleteJob={() => loadData()}
                onUpdateJob={() => loadData()}
                onMarkPaid={() => loadData()}
              />
            )}

            {currentPage === 'auth' && (
              <Auth 
                user={user} 
                onAuthChange={() => setUser(null)}
                onGoBack={() => setCurrentPage('home')}
              />
            )}
          </>
        )}
      </Suspense>
    </div>
  );
}

export default App;