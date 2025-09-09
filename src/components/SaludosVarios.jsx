import React from 'react';
import Saludo from './Saludo';

function SaludosVarios() {
  return (
    <div className="card">
      <h1>8. Componente con props</h1>
      <Saludo nombre="Juan" />
      <Saludo nombre="María" />
      <Saludo nombre="Pedro" />
    </div>
  );
}

export default SaludosVarios;
