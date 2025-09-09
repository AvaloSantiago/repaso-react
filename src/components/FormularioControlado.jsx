import React, { useState } from 'react';

function FormularioControlado() {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');

  return (
    <div className="card">
      <h1>11. Formulario controlado</h1>
      <form>
        <input
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </form>
      <div>
        <h3>Valores en tiempo real:</h3>
        <p>Nombre: {nombre}</p>
        <p>Email: {email}</p>
      </div>
    </div>
  );
}

export default FormularioControlado;
