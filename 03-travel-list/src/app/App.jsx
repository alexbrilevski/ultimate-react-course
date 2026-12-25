import PackingList from "../features/packingList/PackingList";
import Stats from "../features/stats/Stats";
import Logo from "./components/Logo";

function App() {
  return (
    <div className="app">
      <Logo />
      <PackingList />
      <Stats />
    </div>
  );
}

export default App;
