import { useState } from 'react';

function BackgroundColorChanger() {
  const [color, setColor] = useState('transparent');

  return (
    <div className="card" style={{ backgroundColor: color }}>
      <h1>4. Cambiar color de fondo</h1>
      <select onChange={(e) => setColor(e.target.value)}>
        <option value="transparent">Selecciona un color</option>
        <option value="#ff0000">Rojo</option>
        <option value="#00ff00">Verde</option>
        <option value="#0000ff">Azul</option>
        <option value="#ffff00">Amarillo</option>
      </select>
    </div>
  );
}

export default BackgroundColorChanger;
