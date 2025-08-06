import React, { useState, useEffect } from 'react';

function CharacterForm({ onAddCharacter, onUpdateCharacter, modoEdicion, personajeEnEdicion }) {
  const [nombre, setNombre] = useState('');
  const [rango, setRango] = useState('');
  const [edad, setEdad] = useState('');
  const [afinidad, setAfinidad] = useState('');
  const [id, setId] = useState(null);

  useEffect(() => {
    if (modoEdicion && personajeEnEdicion) {
      setNombre(personajeEnEdicion.nombre);
      setRango(personajeEnEdicion.rango || '');
      setEdad(personajeEnEdicion.edad || '');
      setAfinidad(personajeEnEdicion.afinidad);
      setId(personajeEnEdicion.id);
    }
  }, [modoEdicion, personajeEnEdicion]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nombre || !rango || !edad || !afinidad) {
      alert('Por favor completa todos los campos.');
      return;
    }

    const personaje = {
      id: id || Date.now(),
      nombre,
      rango,
      edad,
      afinidad,
    };

    if (modoEdicion) {
      onUpdateCharacter(personaje);
    } else {
      onAddCharacter(personaje);
    }

    // limpiar formulario
    setNombre('');
    setRango('');
    setEdad('');
    setAfinidad('');
    setId(null);
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        marginBottom: '1rem',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '0.7rem',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        style={inputStyle}
      />
      <input
        type="number"
        placeholder="Edad"
        value={edad}
        onChange={(e) => setEdad(e.target.value)}
        style={inputStyle}
      />
      <select value={rango} onChange={(e) => setRango(e.target.value)} style={inputStyle}>
        <option value="">Selecciona rango</option>
        <option value="Mizunoto">Mizunoto</option>
        <option value="Mizunoe">Mizunoe</option>
        <option value="Kanoto">Kanoto</option>
        <option value="Kanoe">Kanoe</option>
        <option value="Tsuchinoto">Tsuchinoto</option>
        <option value="Tsuchinoe">Tsuchinoe</option>
        <option value="Hinoto">Hinoto</option>
        <option value="Hinoe">Hinoe</option>
        <option value="Kinoto">Kinoto</option>
        <option value="Kinoe">Kinoe</option>
      </select>
      <select value={afinidad} onChange={(e) => setAfinidad(e.target.value)} style={inputStyle}>
        <option value="">Selecciona afinidad</option>
        <option value="fuego">🔥 Fuego</option>
        <option value="agua">🌊 Agua</option>
        <option value="viento">🍃 Viento</option>
        <option value="amor">💗 Amor</option>
        <option value="serpiente">🐍 Serpiente</option>
        <option value="sonido">🎵 Sonido</option>
        <option value="piedra">⛰ Piedra</option>
        <option value="niebla">🌫 Niebla</option>
        <option value="insecto">🦋 Insecto</option>
      </select>
      <button type="submit" style={buttonStyle}>
        {modoEdicion ? 'Actualizar Personaje' : 'Guardar Personaje'}
      </button>
    </form>
  );
}

const inputStyle = {
  padding: '0.4rem',
  borderRadius: '6px',
  border: '1px solid #ccc',
  minWidth: '150px',
  fontSize: '14px',
  transition: 'all 0.3s ease-in-out',
};

const buttonStyle = {
  backgroundColor: '#28a745',
  color: 'white',
  border: 'none',
  borderRadius: '6px',
  padding: '0.5rem 1rem',
  fontWeight: 'bold',
  cursor: 'pointer',
  transition: 'all 0.3s ease-in-out',
};

export default CharacterForm;
