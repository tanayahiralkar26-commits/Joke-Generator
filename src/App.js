import { useState } from "react";
import './App.css';

function App() {
  const [joke, setJoke] = useState("");

  // Option 1: Single random joke from general category (default)
  function getRandomJoke() {
  // First, fetch the joke
  fetch("https://official-joke-api.appspot.com/random_joke")
    .then(res => res.json())
    .then(data => setJoke(`${data.setup} - ${data.punchline}`))
    .catch(err => console.log(err));

  // Then, change the container color
  const colors = ["#fcb69f","#ff7e5f","#a1c4fd","#c2e9fb","#fbc2eb"];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  document.querySelector(".container").style.background = randomColor;
}

  // Option 2: Programming joke
  function getProgrammingJoke() {
  // Fetch the programming joke
  fetch("https://official-joke-api.appspot.com/jokes/programming/random")
    .then(res => res.json())
    .then(data => setJoke(`${data[0].setup} - ${data[0].punchline}`)) // data[0] because API returns array
    .catch(err => console.log(err));

  // Change container color
  const colors = ["#fcb69f","#ff7e5f","#a1c4fd","#c2e9fb","#fbc2eb"];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  document.querySelector(".container").style.background = randomColor;
}

  // Option 3: Pick a random joke from multiple fetched jokes
  function getRandomFromTen() {
    fetch("https://official-joke-api.appspot.com/jokes/ten")
      .then(res => res.json())
      .then(data => {
        const randomIndex = Math.floor(Math.random() * data.length);
        const jokeItem = data[randomIndex];
        setJoke(`${jokeItem.setup} - ${jokeItem.punchline}`);
        console.log(data);
      });
      
  }

  // Option 4: Custom offline jokes array
  const myJokes = [
    "Why did the chicken cross the road? - To get to the other side!",
    "I told my computer I needed a break, and it said no problem — it crashed!",
    "Why don’t scientists trust atoms? - Because they make up everything!",
    "Why did the math book look sad? - Because it had too many problems!"
  ];

  function getCustomJoke() {
    const randomIndex = Math.floor(Math.random() * myJokes.length);
    setJoke(myJokes[randomIndex]);
    
  }

  return (
    <div className="App">
    <div className="container">
  <h1>Random Joke Generator</h1>
  <p className="fade">😂 {joke} 🎉</p>
  <div className="buttons">
    <button onClick={getRandomJoke}>General Joke</button>
    <button onClick={getProgrammingJoke}>Programming Joke</button>
    <button onClick={getRandomFromTen}>Random from 10</button>
    <button onClick={getCustomJoke}>Custom Joke</button>
  </div>
</div>
</div>
  );
}

export default App;


