import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000"; // Ajuste a URL conforme necessário

export default function Filmes() {
  const [filmes, setFilmes] = useState([]);
  const [categorias, setCategorias] = useState([]); // Agora estamos carregando as categorias aqui
  const [form, setForm] = useState({
    titulo: "",
    genero: "",
    ano: "",
    sinopse: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Função para buscar filmes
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

  // Função para buscar as categorias (gêneros)
  async function fetchCategorias() {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get(`${API}/categorias`); // Rota para obter as categorias
      if (res.data.resultado === "ok") {
        setCategorias(res.data.conteudo); // Armazenando as categorias no estado
      } else {
        setError("Erro ao carregar categorias");
      }
    } catch (e) {
      setError("Erro ao carregar categorias");
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchFilmes();
    fetchCategorias(); // Aqui buscamos as categorias também
  }, []);

  // Função para enviar o formulário e criar um filme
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
    <div style={styles.container}>
      <h2 style={styles.title}>Filmes</h2>

      {loading && <p style={styles.loading}>Carregando...</p>}
      {error && <p style={styles.error}>{error}</p>}

      <div style={styles.moviesContainer}>
        {filmes.map((f) => (
          <div key={f.id} style={styles.movieCard}>
            <h3>{f.titulo}</h3>
            <p><strong>Ano:</strong> {f.ano}</p>
            <p><strong>Gênero:</strong> {f.genero}</p>
            <p><strong>Sinopse:</strong> {f.sinopse}</p>
          </div>
        ))}
      </div>

      <h3 style={styles.formTitle}>Adicionar Filme</h3>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          style={styles.input}
          placeholder="Título"
          value={form.titulo}
          onChange={(e) => setForm({ ...form, titulo: e.target.value })}
          required
        />
        <input
          style={styles.input}
          placeholder="Ano"
          type="number"
          value={form.ano}
          onChange={(e) => setForm({ ...form, ano: e.target.value })}
          required
        />
        <textarea
          style={styles.textarea}
          placeholder="Sinopse"
          value={form.sinopse}
          onChange={(e) => setForm({ ...form, sinopse: e.target.value })}
          required
        />
        <select
          style={styles.select}
          value={form.genero}
          onChange={(e) => setForm({ ...form, genero: e.target.value })}
          required
        >
          <option value="">Selecione um Gênero</option>
          {categorias.length > 0 ? (
            categorias.map((categoria) => (
              <option key={categoria.id} value={categoria.nome}>
                {categoria.nome}
              </option>
            ))
          ) : (
            <option>Carregando categorias...</option>
          )}
        </select>

        <button style={styles.button} type="submit">Adicionar Filme</button>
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
  loading: {
    textAlign: "center",
    color: "#007BFF",
  },
  error: {
    color: "red",
    fontWeight: "bold",
    textAlign: "center",
  },
  moviesContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: "20px",
    marginTop: "20px",
  },
  movieCard: {
    backgroundColor: "#fff",
    padding: "15px",
    borderRadius: "8px",
    boxShadow: "0 2px 6px rgba(0, 0, 0, 0.1)",
    textAlign: "left",
    transition: "transform 0.2s ease-in-out",
  },
  movieCardHover: {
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
  textarea: {
    padding: "10px",
    fontSize: "1rem",
    borderRadius: "5px",
    border: "1px solid #ccc",
    minHeight: "100px",
    resize: "vertical",
  },
  select: {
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
