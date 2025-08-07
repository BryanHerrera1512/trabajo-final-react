import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaEdit, FaTrash } from 'react-icons/fa';

function CharacterList({ onEditCharacter }) {
  const [personajes, setPersonajes] = useState([]);

  const imagenesPilares = {
    fuego: 'https://i.postimg.cc/43vWFt43/Pilar-Llama.jpg',
    agua: 'https://i.postimg.cc/9fWwmjpp/Pilar-Agua.jpg',
    viento: 'https://i.postimg.cc/5NHnWD9T/Pilar-Viento.jpg',
    amor: 'https://i.postimg.cc/fR92mp6m/Pilar-Amor.jpg',
    serpiente: 'https://i.postimg.cc/KjWfgDf0/Pilar-Serpiente.jpg',
    sonido: 'https://i.postimg.cc/WpYXKsV0/Pilar-Sonido.jpg',
    piedra: 'https://i.postimg.cc/bJ33qhtc/Pilar-Roca.jpg',
    niebla: 'https://i.postimg.cc/k5PjcwmZ/Pilar-Niebla.jpg',
    insecto: 'https://i.postimg.cc/LXHxdXh3/Pilar-Insecto.jpg',
  };

  const imagenPorDefecto = 'https://static.thenounproject.com/png/6823849-512.png';

  useEffect(() => {
    axios.get('http://localhost:3001/personajes')
      .then(res => setPersonajes(res.data))
      .catch(err => console.error('Error al cargar personajes:', err));
  }, []);

  const eliminarPersonaje = (id) => {
    axios.delete(`http://localhost:3001/personajes/${id}`)
      .then(() => setPersonajes(personajes.filter(p => p.id !== id)))
      .catch(err => console.error('Error al eliminar personaje:', err));
  };

  return (
    <section
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '1.5rem',
        padding: '1rem'
      }}
    >
      {personajes.map((personaje, index) => {
        const imagen = imagenesPilares[personaje.afinidad?.toLowerCase()] || imagenPorDefecto;

        return (
          <div
            key={personaje.id}
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '16px',
              padding: '1rem',
              textAlign: 'center',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
              transition: 'transform 0.2s ease-in-out',
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            <h3 style={{ marginBottom: '0.5rem', fontWeight: 'bold' }}>
              #{String(index + 1).padStart(4, '0')} - {personaje.nombre}
            </h3>
            <img
              src={imagen}
              alt={personaje.afinidad}
              style={{
                width: '120px',
                height: '120px',
                objectFit: 'cover',
                borderRadius: '12px',
                marginBottom: '0.5rem',
                border: '2px solid #ddd'
              }}
            />
            <p><strong>Rango:</strong> {personaje.rango || 'Desconocido'}</p>
            <p><strong>Afinidad:</strong> {personaje.afinidad || 'Sin afinidad'}</p>
            <p><strong>Edad:</strong> {personaje.edad || '??'}</p>
            <div style={{ marginTop: '0.7rem', display: 'flex', justifyContent: 'center', gap: '1rem' }}>
              <button
                onClick={() => onEditCharacter(personaje)}
                style={{
                  backgroundColor: '#007bff',
                  color: 'white',
                  border: 'none',
                  padding: '0.4rem 0.7rem',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.3rem'
                }}
              >
                <FaEdit /> Editar
              </button>
              <button
                onClick={() => eliminarPersonaje(personaje.id)}
                style={{
                  backgroundColor: '#dc3545',
                  color: 'white',
                  border: 'none',
                  padding: '0.4rem 0.7rem',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.3rem'
                }}
              >
                <FaTrash /> Eliminar
              </button>
            </div>
          </div>
        );
      })}
    </section>
  );
}

export default CharacterList;
