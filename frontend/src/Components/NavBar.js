import React, { useState, useEffect, useRef } from 'react';

const Navbar = ({ onSelectSection }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };
  useEffect(() => {
  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setDropdownOpen(false);
    }
  };

  if (dropdownOpen) {
    document.addEventListener('mousedown', handleClickOutside);
  }

  return () => {
    document.removeEventListener('mousedown', handleClickOutside);
  };
}, [dropdownOpen]);

  const handleLogout = () => {
    localStorage.clear();
    window.location.reload();
  };

  return (
    <nav
      style={{
        backgroundColor: '#1b2a41',
        padding: '1rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        position: 'relative', // Important for dropdown
      }}
    >
      <div style={{ position: 'relative' }}>
        <button
          onClick={toggleDropdown}
          style={{
            padding: '10px',
            backgroundColor: '#4e73df',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          ☰ Menu
        </button>

        {dropdownOpen && (
          <div
            ref={dropdownRef}
            style={{
              backgroundColor: '#fff',
              color: '#000',
              boxShadow: '0px 4px 8px rgba(0,0,0,0.2)',
              marginTop: '10px',
              position: 'absolute',
              top: '100%',
              left: 0,
              zIndex: 1000,
              borderRadius: '5px',
              overflow: 'hidden',
            }}
          >
            <button onClick={() => onSelectSection('profile')} style={dropdownItemStyle}>👤 Profile</button>
            <button onClick={() => onSelectSection('upload')} style={dropdownItemStyle}>📤 Upload File</button>
            <button onClick={() => onSelectSection('history')} style={dropdownItemStyle}>🕘 Upload History</button>
          </div>
        )}
      </div>

      <button
        onClick={handleLogout}
        style={{
          backgroundColor: '#f56565',
          color: 'white',
          padding: '10px',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
        }}
      >
        Logout
      </button>
    </nav>
  );
};

const dropdownItemStyle = {
  display: 'block',
  width: '200px',
  padding: '10px',
  backgroundColor: '#fff',
  borderBottom: '1px solid #ccc',
  textAlign: 'left',
  cursor: 'pointer',
  border: 'none',
};

export default Navbar;
