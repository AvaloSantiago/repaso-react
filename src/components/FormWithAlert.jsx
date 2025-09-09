import { useState } from 'react';

function FormWithAlert() {
  const [formData, setFormData] = useState('');

  return (
    <div className="card">
      <h1>5. Formulario con alerta</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          alert(formData);
        }}
      >
        <input
          type="text"
          value={formData}
          onChange={(e) => setFormData(e.target.value)}
          placeholder="Ingresa texto y envía"
        />
        <button type="submit">Enviar</button>
      </form>
    </div>
  );
}

export default FormWithAlert;
