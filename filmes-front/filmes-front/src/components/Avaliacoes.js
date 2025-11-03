// src/components/Avaliacoes.js
import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000";

export default function Avaliacoes() {
  const [avaliacoes, setAvaliacoes] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [filmes, setFilmes] = useState([]);
  const [form, setForm] = useState({
    filme_id: "",
    usuario_id: "",
    nota: "",
    comentario: "",
  });
  const [error, setError] = useState(null);

  async function fetchDados() {
    try {
      const [resAvaliacoes, resUsuarios, resFilmes] = await Promise.all([
        axios.get(`${API}/avaliacoes`),
        axios.get(`${API}/usuarios`),
        axios.get(`${API}/filmes`),
      ]);

      if (resAvaliacoes.data.resultado === "ok") setAvaliacoes(resAvaliacoes.data.conteudo);
      if (resUsuarios.data.resultado === "ok") setUsuarios(resUsuarios.data.conteudo);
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

    if (!form.filme_id || !form.usuario_id) {
      setError("Selecione filme e usuário");
      return;
    }

    try {
      const res = await axios.post(`${API}/avaliacoes`, {
        filme_id: Number(form.filme_id),
        usuario_id: Number(form.usuario_id),
        nota: Number(form.nota),
        comentario: form.comentario,
      });

      if (res.data.id) {
        setForm({ filme_id: "", usuario_id: "", nota: "", comentario: "" });
        fetchDados();
      } else {
        setError("Erro ao criar avaliação");
      }
    } catch {
      setError("Erro ao criar avaliação");
    }
  }

  return (
    <div>
      <h2>Avaliações</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <ul>
        {avaliacoes.map((a) => (
          <li key={a.id}>
            <b>{a.filme}</b> avaliado por <i>{a.usuario}</i> - Nota: {a.nota}
            <br />
            Comentário: {a.comentario}
          </li>
        ))}
      </ul>

      <h3>Adicionar Avaliação</h3>
      <form onSubmit={handleSubmit}>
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
        <select
          value={form.usuario_id}
          onChange={(e) => setForm({ ...form, usuario_id: e.target.value })}
          required
        >
          <option value="">Selecione um Usuário</option>
          {usuarios.map((u) => (
            <option key={u.id} value={u.id}>
              {u.nome}
            </option>
          ))}
        </select>
        <br />
        <input
          type="number"
          min="0"
          max="10"
          step="0.1"
          placeholder="Nota"
          value={form.nota}
          onChange={(e) => setForm({ ...form, nota: e.target.value })}
          required
        />
        <br />
        <textarea
          placeholder="Comentário"
          value={form.comentario}
          onChange={(e) => setForm({ ...form, comentario: e.target.value })}
          required
        />
        <br />
        <button type="submit">Adicionar Avaliação</button>
      </form>
    </div>
  );
}
