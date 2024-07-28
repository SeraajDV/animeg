import "./App.css";
import Header from "./components/Header/Header";
import Main from "./components/Main/Main";
import Input from "./components/SearchOrAdd/Input/Input";
import SearchOrAdd from "./components/SearchOrAdd/SearchOrAdd";

export default function App() {
  return (
    <div className="App">
      <Header />
      <SearchOrAdd />
      <Main />
    </div>
  );
}
