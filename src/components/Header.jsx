import React from 'react';

function Header() {
  return (
    <header style={styles.header}>
      <h1 style={styles.title}>🎮 Gestor de Personajes</h1>
    </header>
  );
}

const styles = {
  header: {
    backgroundColor: '#1e1e1e',
    padding: '1rem 2rem',
    textAlign: 'center',
    boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
  },
  title: {
    color: '#ffffff',
    margin: 0,
    fontSize: '2rem',
    letterSpacing: '1px',
  },
};

export default Header;
