import { Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/home";
import Success from "./pages/success";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" Component={Home} />
        <Route path="/success" Component={Success} />
      </Routes>
    </>
  );
}

export default App;
