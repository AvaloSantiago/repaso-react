import React, { useState } from 'react';

function TotalConReduce() {
  const [precios, setPrecios] = useState([100, 10, 5, 5]);
  const [nuevoPrecio, setNuevoPrecio] = useState('');
  const [resultado, setResultado] = useState(null);

  const handleAgregarPrecio = () => {
    if (nuevoPrecio.trim() !== '') {
      setPrecios([...precios, Number(nuevoPrecio)]);
      setNuevoPrecio('');
      setResultado(null);
    }
  };

  const calcularSuma = () => {
    const total = precios.reduce((acumulador, precio) => acumulador + precio, 0);
    setResultado(`La suma total es: ${total}`);
  };

  const calcularResta = () => {
    if (precios.length > 0) {
      const resta = precios.slice(1).reduce((acumulador, precio) => acumulador - precio, precios[0]);
      setResultado(`Partiendo de ${precios[0]} y restando los demás, el resultado es: ${resta}`);
    } else {
        setResultado('No hay precios para restar');
    }
  };


  return (
    <div className="card">
      <h1>10. Reducir con .reduce()</h1>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
        <input
          type="number"
          value={nuevoPrecio}
          onChange={(e) => setNuevoPrecio(e.target.value)}
          placeholder="Agregar precio"
        />
        <button onClick={handleAgregarPrecio}>Agregar</button>
      </div>
      <div style={{ display: 'flex', gap: '10px' }}>
        <button onClick={calcularSuma}>Calcular Suma</button>
        <button onClick={calcularResta}>Calcular Resta</button>
      </div>
      <p>Precios: {precios.join(', ')}</p>
      {resultado && <p style={{ fontWeight: 'bold' }}>{resultado}</p>}
    </div>
  );
}

export default TotalConReduce;
