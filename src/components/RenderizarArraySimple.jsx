import React from 'react';

function RenderizarArraySimple() {
  const personas = ['Juan', 'María', 'Pedro', 'Ana'];

  return (
    <div className="card">
      <h1>6. Renderizar un array simple</h1>
      <ul>
        {personas.map((nombre, index) => (
          <li key={index}>{nombre}</li>
        ))}
      </ul>
    </div>
  );
}

export default RenderizarArraySimple;
