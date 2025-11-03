// src/App.js

import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Filmes from "./components/Filmes";
import Usuarios from "./components/Usuarios";
import Avaliacoes from "./components/Avaliacoes";
import Categorias from "./components/Categorias";
import Autores from "./components/Autores";

function App() {
  return (
    <Router>
      <div style={{ padding: 20 }}>
        <h1>App Filmes</h1>
        <nav>
          <Link to="/">Filmes</Link> |{" "}
          <Link to="/usuarios">Usuários</Link> |{" "}
          <Link to="/avaliacoes">Avaliações</Link> |{" "}
          <Link to="/categorias">Categorias</Link> |{" "}
          <Link to="/autores">Autores</Link>
        </nav>

        <hr />

        <Routes>
          <Route path="/" element={<Filmes />} />
          <Route path="/usuarios" element={<Usuarios />} />
          <Route path="/avaliacoes" element={<Avaliacoes />} />
          <Route path="/categorias" element={<Categorias />} />
          <Route path="/autores" element={<Autores />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
