/**
 * component
 * jsx
 * props
 * state
 * events
 * conditional rendering
 *
 */
//**********pending*********************************** */
/**
 * API
 *
 */

/**
 * 1. just write a simple fetch with json conversion
 * 2. wrap the data loading component under suspense
 */


// system 1
fetch("https://jsonplaceholder.typicode.com/todos")
  .then((response) => response.json())
  .then((json) => console.log(json));

// system 2
const loadData = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos");
  const data = res.json();
  console.log(data);
};

//
