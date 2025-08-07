import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Header from './components/Header';
import CharacterForm from './components/CharacterForm';
import CharacterList from './components/CharacterList';
import CharacterSearch from './components/CharacterSearch';
import './App.css';

function App() {
  const [personajes, setPersonajes] = useState([]);
  const [filtro, setFiltro] = useState('');
  const [modoEdicion, setModoEdicion] = useState(false);
  const [personajeEnEdicion, setPersonajeEnEdicion] = useState(null);

  const fetchCharacters = async () => {
    try {
      const response = await axios.get('http://localhost:3001/personajes');
      setPersonajes(response.data);
    } catch (error) {
      console.error('Error al obtener personajes:', error);
    }
  };

  useEffect(() => {
    fetchCharacters();
  }, []);

  const eliminarPersonaje = async (id) => {
    try {
      await axios.delete(`http://localhost:3001/personajes/${id}`);
      fetchCharacters();
    } catch (error) {
      console.error('Error al eliminar personaje:', error);
    }
  };

  const iniciarEdicion = (personaje) => {
    setModoEdicion(true);
    setPersonajeEnEdicion(personaje);
  };

  const personajesFiltrados = personajes.filter(p =>
    p.nombre.toLowerCase().includes(filtro.toLowerCase())
  );

  return (
    <>
      <Header />
      <main style={{ padding: '1rem' }}>
        <CharacterForm
          fetchCharacters={fetchCharacters}
          modoEdicion={modoEdicion}
          personajeEnEdicion={personajeEnEdicion}
          setModoEdicion={setModoEdicion}
        />
        <CharacterSearch filtro={filtro} setFiltro={setFiltro} />
        <h2>Lista de Personajes</h2>
        <CharacterList
          personajes={personajesFiltrados}
          onDeleteCharacter={eliminarPersonaje}
          onEditCharacter={iniciarEdicion}
        />
      </main>
    </>
  );
}

export default App;
