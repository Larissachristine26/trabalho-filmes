import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000";

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [form, setForm] = useState({ nome: "", email: "", senha: "" });
  const [error, setError] = useState(null);

  // Função para buscar usuários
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

  // Função para enviar o formulário e criar um usuário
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
    <div style={styles.container}>
      <h2 style={styles.title}>Usuários</h2>
      {error && <p style={styles.error}>{error}</p>}

      <div style={styles.usersContainer}>
        {usuarios.map((u) => (
          <div key={u.id} style={styles.userCard}>
            <h3>{u.nome}</h3>
            <p><strong>Email:</strong> {u.email}</p>
          </div>
        ))}
      </div>

      <h3 style={styles.formTitle}>Adicionar Usuário</h3>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          style={styles.input}
          placeholder="Nome"
          value={form.nome}
          onChange={(e) => setForm({ ...form, nome: e.target.value })}
          required
        />
        <input
          style={styles.input}
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          style={styles.input}
          placeholder="Senha"
          type="password"
          value={form.senha}
          onChange={(e) => setForm({ ...form, senha: e.target.value })}
          required
        />
        <button style={styles.button} type="submit">Adicionar</button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f4f7f6",
    maxWidth: "900px",
    margin: "auto",
    borderRadius: "8px",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
  },
  title: {
    textAlign: "center",
    color: "#333",
  },
  error: {
    color: "red",
    fontWeight: "bold",
    textAlign: "center",
  },
  usersContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: "20px",
    marginTop: "20px",
  },
  userCard: {
    backgroundColor: "#fff",
    padding: "15px",
    borderRadius: "8px",
    boxShadow: "0 2px 6px rgba(0, 0, 0, 0.1)",
    textAlign: "left",
    transition: "transform 0.2s ease-in-out",
  },
  userCardHover: {
    transform: "scale(1.05)",
  },
  formTitle: {
    marginTop: "30px",
    fontSize: "1.5rem",
    fontWeight: "bold",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    maxWidth: "600px",
    margin: "20px auto",
  },
  input: {
    padding: "10px",
    fontSize: "1rem",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "10px 20px",
    fontSize: "1rem",
    borderRadius: "5px",
    backgroundColor: "#28a745",
    color: "#fff",
    border: "none",
    cursor: "pointer",
    transition: "background-color 0.2s ease",
  },
  buttonHover: {
    backgroundColor: "#218838",
  },
};
