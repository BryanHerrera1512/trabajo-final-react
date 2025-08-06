import React from 'react';

function CharacterSearch({ filtro, setFiltro }) {
  return (
    <div style={{ marginBottom: '1rem' }}>
      <input
        type="text"
        placeholder="Buscar personaje..."
        value={filtro}
        onChange={(e) => setFiltro(e.target.value)}
        style={{
          padding: '0.5rem',
          width: '100%',
          maxWidth: '400px',
          fontSize: '1rem',
          borderRadius: '4px',
          border: '1px solid #ccc',
        }}
      />
    </div>
  );
}

export default CharacterSearch;
