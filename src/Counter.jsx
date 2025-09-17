import { useState } from "react"; //imported automatically

export default function Counter() {
  //useState import
  const [count, setCount] = useState(0);

  //arrow function without params
  const handleAdd = () => {
    const newCount = count + 1;
    setCount(newCount);
  };

  const counterStyle = {
    border: "5px solid yellow",
    margin: "10px",
    padding: "10px",
    borderRadius: "20px",
  };
  return (
    <div style={counterStyle}>
      <h3>Count: {count}</h3>
      <button onClick={handleAdd}>Add</button>
    </div>
  );
}
