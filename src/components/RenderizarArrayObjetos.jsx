import React from 'react';

function RenderizarArrayObjetos() {
  const productos = [
    { item: 'Manzana', precio: 2500 },
    { item: 'Banana', precio: 1800 },
    { item: 'Naranja', precio: 2000 },
  ];

  return (
    <div className="card">
      <h1>7. Renderizar array de objetos</h1>
      <ul>
        {productos.map((producto, index) => (
          <li key={index}>
            {producto.item} - ${producto.precio}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default RenderizarArrayObjetos;
