import "./App.css";
import Counter from "./Counter";
import Batsman from "./Batsman";
import Users from "./Users";
import Friends from "./Friends";
import Posts from "./Posts";
import Comments from "./Comments";
import Todos from "./Todos";
import { Suspense } from "react";

// fetch for Users component
const fetchUsers = fetch("https://jsonplaceholder.typicode.com/users").then(
  (res) => res.json()
);

// fetch for Friends component
const fetchFriends = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  return res.json();
};

// fetch for posts component
const fetchPosts = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  return res.json();
};
//fetch for comments
const fetchComments = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/comments");
  return res.json();
};
//fetch for Todos
const fetchTodos = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos");
  return res.json();
};

function App() {
  //promise of Friends
  const friendsPromise = fetchFriends();
  //promise of Posts
  const postsPromise = fetchPosts();
  //promise of Comments
  const commentsPromise = fetchComments();
  //promise of Todos
  const todosPromise = fetchTodos();

  //1. click with normal function
  function clickHandler1() {
    alert("I am clicked with normal function");
  }

  // //2.click with arrow function
  const clickHandler2 = () => {
    alert("I am clicked with arrow function");
  };

  // //3.click with arrow function with parameter
  const clickHandler4 = (num) => {
    const newNum = num + 5;
    alert(newNum);
  };

  return (
    <>
      <h3>Vite + React</h3>

      <Suspense fallback={<h4>Loading</h4>}>
        <Todos todosPromise={todosPromise}></Todos>
      </Suspense>

      <Suspense fallback={<h4>Loading....</h4>}>
        <Comments commentsPromise={commentsPromise}></Comments>
      </Suspense>

      <Suspense fallback={<h4>Loading....</h4>}>
        <Posts postsPromise={postsPromise}></Posts>
      </Suspense>

      {/* ************************************************** */}
      {/* suspense for Friends component */}
      <Suspense fallback={<h3>Loading......</h3>}>
        <Friends friendsPromise={friendsPromise}></Friends>
      </Suspense>

      {/* suspense for Users component */}
      <Suspense fallback={<h3>Loading.....</h3>}>
        <Users fetchUsers={fetchUsers}></Users>
      </Suspense>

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
