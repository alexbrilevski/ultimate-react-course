import Menu from "../features/menu/Menu";
import Footer from "./components/Footer";
import Header from "./components/Header";

export default function App() {
  return (
    <div className="container">
      <Header />
      <Menu />
      <Footer />
    </div>
  );
}
