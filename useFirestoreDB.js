import { useState } from 'react';
import {
  collection,
  doc,
  setDoc,
  deleteDoc,
  updateDoc,
  getDocs,
  query,
  where,
  serverTimestamp
} from 'firebase/firestore';
import { db } from '../firebase-config';

export const useFirestoreDB = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all documents
  const fetchAll = async (collectionName) => {
    try {
      setLoading(true);
      const q = query(collection(db, collectionName));
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (err) {
      setError(err.message);
      console.error('Error fetching:', err);
      return [];
    } finally {
      setLoading(false);
    }
  };

  // Fetch filtered
  const fetchFiltered = async (collectionName, filterField, filterValue) => {
    try {
      setLoading(true);
      const q = query(
        collection(db, collectionName),
        where(filterField, '==', filterValue)
      );
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (err) {
      setError(err.message);
      console.error('Error fetching filtered:', err);
      return [];
    } finally {
      setLoading(false);
    }
  };

  // Add document
  const addDoc = async (collectionName, data) => {
    try {
      setLoading(true);
      const docId = `${collectionName}_${Date.now()}`;
      
      // ✅ أضفنا serverTimestamp
      await setDoc(doc(db, collectionName, docId), {
        ...data,
        id: docId,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      return docId;
    } catch (err) {
      setError(err.message);
      console.error('Error adding doc:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // ✅ تحديث document - الحل الصحيح
  const updateDocField = async (collectionName, docId, data) => {
    try {
      setLoading(true);
      
      // ✅ استخدم updateDoc بدل setDoc
      await updateDoc(doc(db, collectionName, docId), {
        ...data,
        updatedAt: serverTimestamp()
      });
      
      console.log('Document updated:', docId);
    } catch (err) {
      setError(err.message);
      console.error('Error updating doc:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Delete document
  const deleteDocField = async (collectionName, docId) => {
    try {
      setLoading(true);
      await deleteDoc(doc(db, collectionName, docId));
      console.log('Document deleted:', docId);
    } catch (err) {
      setError(err.message);
      console.error('Error deleting doc:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    fetchAll,
    fetchFiltered,
    addDoc,
    updateDocField,
    deleteDocField,
    loading,
    error
  };
};