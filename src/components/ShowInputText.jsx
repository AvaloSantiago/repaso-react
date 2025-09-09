import { useState } from 'react';

function ShowInputText() {
  const [inputText, setInputText] = useState('');
  const [textToShow, setTextToShow] = useState('');

  return (
    <div className="card">
      <h1>2. Mostrar texto ingresado</h1>
      <input type="text" value={inputText} onChange={(e) => setInputText(e.target.value)} />
      <button onClick={() => setTextToShow(inputText)}>Mostrar texto</button>
      {textToShow && <p>{textToShow}</p>}
    </div>
  );
}

export default ShowInputText;
