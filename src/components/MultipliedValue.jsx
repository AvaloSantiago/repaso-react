import { useState } from 'react';

function MultipliedValue() {
  const [number, setNumber] = useState(0);

  return (
    <div className="card">
      <h1>3. Valor multiplicado en tiempo real</h1>
      <input
        type="number"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
        placeholder="Ingresa un número"
      />
      <p>Multiplicado por 2: {number * 2}</p>
    </div>
  );
}

export default MultipliedValue;