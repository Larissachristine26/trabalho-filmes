// src/components/Usuarios.js
import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000";

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [form, setForm] = useState({ nome: "", email: "", senha: "" });
  const [error, setError] = useState(null);

  async function fetchUsuarios() {
    try {
      const res = await axios.get(`${API}/usuarios`);
      if (res.data.resultado === "ok") {
        setUsuarios(res.data.conteudo);
      }
    } catch (e) {
      setError("Erro ao carregar usuários");
    }
  }

  useEffect(() => {
    fetchUsuarios();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    try {
      const res = await axios.post(`${API}/usuarios`, form);
      if (res.data.resultado === "ok") {
        setForm({ nome: "", email: "", senha: "" });
        fetchUsuarios();
      } else {
        setError("Erro ao criar usuário");
      }
    } catch (e) {
      setError("Erro ao criar usuário");
    }
  }

  return (
    <div>
      <h2>Usuários</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <ul>
        {usuarios.map((u) => (
          <li key={u.id}>
            <b>{u.nome}</b> - {u.email}
          </li>
        ))}
      </ul>

      <h3>Adicionar Usuário</h3>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Nome"
          value={form.nome}
          onChange={(e) => setForm({ ...form, nome: e.target.value })}
          required
        />
        <input
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          placeholder="Senha"
          type="password"
          value={form.senha}
          onChange={(e) => setForm({ ...form, senha: e.target.value })}
          required
        />
        <button type="submit">Adicionar</button>
      </form>
    </div>
  );
}
