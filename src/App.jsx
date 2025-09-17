import "./App.css";
import Counter from "./Counter";
import Batsman from "./Batsman";

function App() {
  //1. click with normal function
  function clickHandler1() {
    alert("I am clicked with normal function");
  }

  //2.click with arrow function
  const clickHandler2 = () => {
    alert("I am clicked with arrow function");
  };

  //3.click with arrow function with parameter
  const clickHandler4 = (num) => {
    const newNum = num + 5;
    alert(newNum);
  };

  return (
    <>
      <h3>Vite + React</h3>
      <Batsman></Batsman>

      <Counter></Counter>

      {/* with normal function */}
      <button onClick={clickHandler1}>Button1</button>
      {/* with arrow function */}
      <button onClick={clickHandler2}>Button2</button>
      {/* with inline arrow function */}
      <button onClick={() => alert("I am Clicked with Inline arrow function")}>
        Button3
      </button>
      {/*inline params with external arrow function */}
      <button onClick={() => clickHandler4(10)}>Button4</button>
    </>
  );
}

export default App;
