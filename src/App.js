import { Routes, Route } from "react-router-dom";
import LoginScreen from "./components/LoginScreen";
import CadastroScreen from "./components/CadastroScreen";
import RecoveryScreen from "./components/RecoveryScreen";
import Dashboard from "./components/Dashboard";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginScreen />} />
      <Route path="/cadastro" element={<CadastroScreen />} />
      <Route path="/recuperar" element={<RecoveryScreen />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}

export default App;
