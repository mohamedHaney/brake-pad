// components/Autocomplete.jsx
import React, { useState, useRef, useEffect } from 'react';

function Autocomplete({ customers = [], value, onChange, onSelectCustomer, onAddNewCustomer }) {
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const filtered = customers.filter(c => c.name.includes(value));
  const hasExact = customers.some(c => c.name === value);

  const handleInputChange = (e) => {
    onChange(e.target.value);
    setIsOpen(true);
    setHighlightedIndex(-1);
  };

  const handleSelectCustomer = (cust) => {
    onSelectCustomer(cust);
    onChange(cust.name);
    setIsOpen(false);
    setHighlightedIndex(-1);
  };

  const handleAddNew = () => {
    onAddNewCustomer(value);
    onChange(value);
    setIsOpen(false);
  };

  const handleKeyDown = (e) => {
    if (!isOpen) return;

    const items = filtered.length + (hasExact ? 0 : 1);

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setHighlightedIndex(prev => (prev + 1) % items);
        break;
      case 'ArrowUp':
        e.preventDefault();
        setHighlightedIndex(prev => (prev - 1 + items) % items);
        break;
      case 'Enter':
        e.preventDefault();
        if (highlightedIndex === filtered.length && !hasExact) {
          handleAddNew();
        } else if (filtered[highlightedIndex]) {
          handleSelectCustomer(filtered[highlightedIndex]);
        }
        break;
      case 'Escape':
        e.preventDefault();
        setIsOpen(false);
        break;
      default:
        break;
    }
  };

  useEffect(() => {
    if (highlightedIndex >= 0 && listRef.current) {
      const items = listRef.current.querySelectorAll('.ac-item, .ac-new');
      items[highlightedIndex]?.scrollIntoView({ block: 'nearest' });
    }
  }, [highlightedIndex]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest('.ac-wrap')) {
        setIsOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <div className="ac-wrap">
      <input 
        ref={inputRef}
        type="text"
        placeholder="ابدأ اكتب الاسم..."
        value={value}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        onFocus={() => setIsOpen(true)}
        autoComplete="off"
      />
      {isOpen && (value || filtered.length > 0) && (
        <div className="ac-list" ref={listRef}>
          {filtered.map((cust, idx) => (
            <div 
              key={cust.id}
              className={`ac-item ${idx === highlightedIndex ? 'active' : ''}`}
              onMouseDown={() => handleSelectCustomer(cust)}
              onMouseEnter={() => setHighlightedIndex(idx)}
            >
              <span className="ac-item-name">{cust.name}</span>
              <span className="ac-item-id">#{cust.id.slice(-5)}</span>
            </div>
          ))}
          {!hasExact && value && (
            <div 
              className={`ac-new ${highlightedIndex === filtered.length ? 'active' : ''}`}
              onMouseDown={handleAddNew}
              onMouseEnter={() => setHighlightedIndex(filtered.length)}
            >
              + إضافة عميل جديد "<strong>{value}</strong>"
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Autocomplete;
