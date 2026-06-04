import { useState, useEffect } from 'react';

function App() {
  const [count, setCount] = useState(1);
  const [button, setButton] = useState(false);

  let counter = 0;

  const handleButtonClick = () => {
    counter++;

    if (counter % 3 === 0) {
      setButton(true);
    }
  };

  useEffect(() => {
    if (button) {
      setButton(false);
      setCount(c => c * 2);
    }
  }, [button]);

  return (
    <section id="center">
      <button
        type="button"
        className="counter"
        onClick={handleButtonClick}
      >
        Count is {count}
      </button>
    </section>
  );
}

export default App;