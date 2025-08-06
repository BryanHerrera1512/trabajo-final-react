import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import CharacterForm from './components/CharacterForm';
import CharacterList from './components/CharacterList';
import CharacterSearch from './components/CharacterSearch';
import './App.css';

function App() {
  const [personajes, setPersonajes] = useState([]);
  const [datosCargados, setDatosCargados] = useState(false);
  const [filtro, setFiltro] = useState('');
  const [modoEdicion, setModoEdicion] = useState(false);
  const [personajeEnEdicion, setPersonajeEnEdicion] = useState(null);
  const [contadorId, setContadorId] = useState(1); // Nuevo contador para IDs incrementales

  const rangos = [
    'Mizunoto', 'Mizunoe', 'Kanoto', 'Kanoe',
    'Tsuchinoto', 'Tsuchinoe', 'Hinoto', 'Hinoe',
    'Kinoto', 'Kinoe'
  ];

  useEffect(() => {
    try {
      const data = localStorage.getItem('personajes');
      if (data) {
        const parsed = JSON.parse(data);
        if (Array.isArray(parsed)) {
          setPersonajes(parsed);
          // Buscar el mayor ID guardado y continuar desde ahí
          if (parsed.length > 0) {
            const maxId = Math.max(...parsed.map(p => p.id));
            setContadorId(maxId + 1);
          }
        }
      }
    } catch (error) {
      console.error('Error al cargar personajes desde localStorage:', error);
    } finally {
      setDatosCargados(true);
    }
  }, []);

  useEffect(() => {
    if (datosCargados) {
      localStorage.setItem('personajes', JSON.stringify(personajes));
    }
  }, [personajes, datosCargados]);

  const agregarPersonaje = (personaje) => {
    const rangoAleatorio = rangos[Math.floor(Math.random() * rangos.length)];
    const nuevoPersonaje = {
      ...personaje,
      id: contadorId,
      rango: rangoAleatorio
    };
    setPersonajes([...personajes, nuevoPersonaje]);
    setContadorId(contadorId + 1); // Incrementar ID
  };

  const eliminarPersonaje = (id) => {
    const nuevos = personajes.filter(p => p.id !== id);
    setPersonajes(nuevos);
  };

  const iniciarEdicion = (personaje) => {
    setModoEdicion(true);
    setPersonajeEnEdicion(personaje);
  };

  const actualizarPersonaje = (personajeActualizado) => {
    const rangoExistente = personajeActualizado.rango || rangos[Math.floor(Math.random() * rangos.length)];
    const personajeConRango = {
      ...personajeActualizado,
      rango: rangoExistente
    };

    const nuevos = personajes.map((p) =>
      p.id === personajeActualizado.id ? personajeConRango : p
    );

    setPersonajes(nuevos);
    setModoEdicion(false);
    setPersonajeEnEdicion(null);
  };

  const personajesFiltrados = personajes.filter(p =>
    p.nombre.toLowerCase().includes(filtro.toLowerCase())
  );

  return (
    <>
      <Header />
      <main style={{ padding: '1rem' }}>
        <CharacterForm
          onAddCharacter={agregarPersonaje}
          onUpdateCharacter={actualizarPersonaje}
          modoEdicion={modoEdicion}
          personajeEnEdicion={personajeEnEdicion}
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
