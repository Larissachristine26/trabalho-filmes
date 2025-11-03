// src/components/Autores.js
import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000";

export default function Autores() {
  const [autores, setAutores] = useState([]);
  const [filmes, setFilmes] = useState([]);
  const [form, setForm] = useState({ nome: "", filme_id: "", biografia: "" });
  const [error, setError] = useState(null);

  async function fetchDados() {
    try {
      const [resAutores, resFilmes] = await Promise.all([
        axios.get(`${API}/autores`),
        axios.get(`${API}/filmes`),
      ]);

      if (resAutores.data.resultado === "ok") setAutores(resAutores.data.conteudo);
      if (resFilmes.data.resultado === "ok") setFilmes(resFilmes.data.conteudo);
    } catch {
      setError("Erro ao carregar dados");
    }
  }

  useEffect(() => {
    fetchDados();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    if (!form.filme_id) {
      setError("Selecione um filme");
      return;
    }

    try {
      const res = await axios.post(`${API}/autores`, {
        nome: form.nome,
        filme_id: Number(form.filme_id),
        biografia: form.biografia,
      });

      if (res.data.id) {
        setForm({ nome: "", filme_id: "", biografia: "" });
        fetchDados();
      } else {
        setError("Erro ao criar autor");
      }
    } catch {
      setError("Erro ao criar autor");
    }
  }

  return (
    <div>
      <h2>Autores</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <ul>
        {autores.map((a) => (
          <li key={a.id}>
            <b>{a.nome}</b> - Filme: <i>{a.filme}</i>
            <br />
            Biografia: {a.biografia}
          </li>
        ))}
      </ul>

      <h3>Adicionar Autor</h3>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Nome do Autor"
          value={form.nome}
          onChange={(e) => setForm({ ...form, nome: e.target.value })}
          required
        />
        <br />
        <select
          value={form.filme_id}
          onChange={(e) => setForm({ ...form, filme_id: e.target.value })}
          required
        >
          <option value="">Selecione um Filme</option>
          {filmes.map((f) => (
            <option key={f.id} value={f.id}>
              {f.titulo}
            </option>
          ))}
        </select>
        <br />
        <textarea
          placeholder="Biografia"
          value={form.biografia}
          onChange={(e) => setForm({ ...form, biografia: e.target.value })}
          required
        />
        <br />
        <button type="submit">Adicionar Autor</button>
      </form>
    </div>
  );
}
