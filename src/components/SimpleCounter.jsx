import { useState } from 'react';

function SimpleCounter() {
  const [count, setCount] = useState(0);

  return (
    <div className="card">
        <h1>1. Contador simple</h1>
      <button onClick={() => setCount((count) => count + 1)}>
        El conteo es {count}
      </button>
    </div>
  );
}

export default SimpleCounter;
