import React, { useState } from 'react';

function FiltroDeFrutas() {
  const [frutas] = useState(['Manzana', 'Banana', 'Naranja', 'Pera', 'Uva']);
  const [filtro, setFiltro] = useState('');

  const frutasFiltradas = frutas.filter((fruta) =>
    fruta.toLowerCase().includes(filtro.toLowerCase())
  );

  return (
    <div className="card">
      <h1>9. Filtro con .filter()</h1>
      <input
        type="text"
        placeholder="Filtrar frutas..."
        value={filtro}
        onChange={(e) => setFiltro(e.target.value)}
      />
      <ul>
        {frutasFiltradas.map((fruta, index) => (
          <li key={index}>{fruta}</li>
        ))}
      </ul>
    </div>
  );
}

export default FiltroDeFrutas;
