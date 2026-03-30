import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import Counter from "./Counter";
import Player from "./Player";
import Users from "./Users";
import { Suspense } from "react";
import Friends from "./Friends";
import Posts from "./Posts";

const fetchUser = fetch("https://jsonplaceholder.typicode.com/users").then(
  (res) => res.json(),
);

const fetchPosts = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  return res.json();
};

const fetchFriends = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  return res.json();
};

function App() {
  const postsPromise = fetchPosts();

  const friendsPromise = fetchFriends();

  function handleClick() {
    alert("I am Clicked.");
  }

  const handleClick2 = () => {
    alert("Button Clicked.");
  };

  const handleAdd5 = (num) => {
    const newNum = num + 5;
    alert(newNum);
  };

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>

        <button onClick={handleClick}>Click Me</button>
        <button onClick={handleClick2}>Click Me 2</button>
        <button onClick={() => alert("The Button Is Clicked.")}>
          Click Here
        </button>

        <button onClick={() => handleAdd5(20)}>Click Add</button>
      </section>

      <section>
        <Suspense fallback={<h3>Posts are Loading.....</h3>}>
          <Posts postsPromise={postsPromise}></Posts>
        </Suspense>

        <Suspense fallback={<h3>Friends are coming for treat.....</h3>}>
          <Friends friendsPromise={friendsPromise}></Friends>
        </Suspense>

        <Suspense fallback={<h3>Loading....</h3>}>
          <Users fetchUser={fetchUser}></Users>
        </Suspense>

        <Player></Player>
        <Counter></Counter>
      </section>
    </>
  );
}

export default App;
