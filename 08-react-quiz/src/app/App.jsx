import { useEffect } from "react";
import Header from "./components/Header";

function App() {
  useEffect(function () {
    fetch("http://localhost:9000/questions")
      .then((res) => res.json())
      .then((data) => console.log(data))
      .catch((err) => console.error(err.message));
  }, []);

  return (
    <div className="app">
      <Header />
    </div>
  );
}

export default App;
