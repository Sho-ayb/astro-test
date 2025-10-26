import { useState } from 'react';

export default function Counter() {
  const [count, setCounter] = useState(0);

  return <button onClick={() => setCounter(count + 1)}>Count: {count}</button>;
}
