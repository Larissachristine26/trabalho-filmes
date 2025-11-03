// src/components/Filmes.js
import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000"; // ajuste a porta se necessário

export default function Filmes() {
  const [filmes, setFilmes] = useState([]);
  const [form, setForm] = useState({
    titulo: "",
    genero: "",
    ano: "",
    sinopse: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function fetchFilmes() {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get(`${API}/filmes`);
      if (res.data.resultado === "ok") {
        setFilmes(res.data.conteudo);
      } else {
        setError("Erro ao carregar filmes");
      }
    } catch (e) {
      setError("Erro ao carregar filmes");
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchFilmes();
  }, []);

  // Função para enviar o formulário e criar o filme
  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    try {
      const res = await axios.post(`${API}/filmes`, {
        titulo: form.titulo,
        genero: form.genero,
        ano: Number(form.ano),
        sinopse: form.sinopse,
      });

      if (res.data.id) {
        setForm({ titulo: "", genero: "", ano: "", sinopse: "" });
        fetchFilmes();
      } else {
        setError("Erro ao criar filme");
      }
    } catch {
      setError("Erro ao criar filme");
    }
  }

  return (
    <div>
      <h2>Filmes</h2>
      {loading && <p>Carregando...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <ul>
        {filmes.map((f) => (
          <li key={f.id}>
            <b>{f.titulo}</b> ({f.ano}) - {f.genero} <br />
            {f.sinopse} <br />
          </li>
        ))}
      </ul>

      <h3>Adicionar Filme</h3>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Título"
          value={form.titulo}
          onChange={(e) => setForm({ ...form, titulo: e.target.value })}
          required
        />
        <input
          placeholder="Ano"
          type="number"
          value={form.ano}
          onChange={(e) => setForm({ ...form, ano: e.target.value })}
          required
        />
        <textarea
          placeholder="Sinopse"
          value={form.sinopse}
          onChange={(e) => setForm({ ...form, sinopse: e.target.value })}
          required
        />
        <br />
        
        <select
          value={form.genero}
          onChange={(e) => setForm({ ...form, genero: e.target.value })}
          required
        >
          <option value="">Selecione um Gênero</option>
          {filmes
            .map(f => f.genero) // Extraímos todos os gêneros
            .filter((value, index, self) => self.indexOf(value) === index) // Garantir que não se repitam
            .map((genero) => (
              <option key={genero} value={genero}>
                {genero}
              </option>
            ))}
        </select>
        <br />
        
        <button type="submit">Adicionar Filme</button>
      </form>
    </div>
  );
}
