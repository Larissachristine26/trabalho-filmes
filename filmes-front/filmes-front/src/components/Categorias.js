// src/components/Categorias.js
import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000";

export default function Categorias() {
  const [categorias, setCategorias] = useState([]);
  const [form, setForm] = useState({ nome: "" });
  const [error, setError] = useState(null);

  async function fetchCategorias() {
    try {
      const res = await axios.get(`${API}/categorias`);
      if (res.data.resultado === "ok") {
        setCategorias(res.data.conteudo);
      } else {
        setError("Erro ao carregar categorias");
      }
    } catch {
      setError("Erro ao carregar categorias");
    }
  }

  useEffect(() => {
    fetchCategorias();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    try {
      const res = await axios.post(`${API}/categorias`, form);
      if (res.data.id) {
        setForm({ nome: "" });
        fetchCategorias();
      } else {
        setError("Erro ao criar categoria");
      }
    } catch {
      setError("Erro ao criar categoria");
    }
  }

  return (
    <div>
      <h2>Categorias</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <ul>
        {categorias.map((c) => (
          <li key={c.id}>
            <b>{c.nome}</b> — Filmes: {c.filmes.length > 0 ? c.filmes.join(", ") : "Nenhum"}
          </li>
        ))}
      </ul>

      <h3>Adicionar Categoria</h3>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Nome da categoria"
          value={form.nome}
          onChange={(e) => setForm({ nome: e.target.value })}
          required
        />
        <button type="submit">Adicionar</button>
      </form>
    </div>
  );
}
