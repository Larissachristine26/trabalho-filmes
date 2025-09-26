from flask import Flask, request, jsonify
from flask_cors import CORS
from pony.orm import db_session, select
from pony.orm import Database, Required, Set, PrimaryKey

db = Database()

# Classes
class Filme(db.Entity):
    id = PrimaryKey(int, auto=True)
    titulo = Required(str)
    genero = Required(str)
    ano = Required(int)
    sinopse = Required(str)
    avaliacoes = Set("Avaliação")
    categoria = Set("Categoria")
    autores = Set("Autor")  

class Usuario(db.Entity):
    id = PrimaryKey(int, auto=True)
    nome = Required(str)
    email = Required(str)
    senha = Required(str)
    avaliacoes = Set("Avaliação")

class Avaliação(db.Entity):
    id = PrimaryKey(int, auto=True)
    nota = Required(float)
    comentario = Required(str)
    filme = Required(Filme)
    usuario = Required(Usuario)

class Categoria(db.Entity):
    id = PrimaryKey(int, auto=True)
    nome = Required(str)
    filmes = Set(Filme)

class Autor(db.Entity):
    id = PrimaryKey(int, auto=True)
    nome = Required(str)
    filme = Required(Filme, reverse="autores") 
    biografia = Required(str)

# Configuração do banco de dados
db.bind(provider='sqlite', filename='database.sqlite', create_db=True)
db.generate_mapping(create_tables=True)

# Flask app
app = Flask(__name__)
CORS(app)

# FILMES
@app.route("/filmes", methods=["POST"])
@db_session
def criar_filme():
    data = request.json
    filme = Filme(titulo=data["titulo"], genero=data["genero"], ano=data["ano"], sinopse=data["sinopse"])
    return jsonify({"id": filme.id})

@app.route("/filmes", methods=["GET"])
@db_session
def listar_filmes():
    return jsonify([
        {
            "id": f.id,
            "titulo": f.titulo,
            "genero": f.genero,
            "ano": f.ano,
            "sinopse": f.sinopse
        }
        for f in Filme.select()
    ])

@app.route("/filmes/<int:id>", methods=["DELETE"])
@db_session
def deletar_filme(id):
    filme = Filme.get(id=id)
    if not filme:
        return {"error": "Filme não encontrado"}, 404
    filme.delete()
    return {"success": True}

# USUÁRIOS
@app.route("/usuarios", methods=["POST"])
@db_session
def criar_usuario():
    data = request.json
    usuario = Usuario(nome=data["nome"], email=data["email"], senha=data["senha"])
    return jsonify({"id": usuario.id})

@app.route("/usuarios", methods=["GET"])
@db_session
def listar_usuarios():
    return jsonify([
        {
            "id": u.id,
            "nome": u.nome,
            "email": u.email
        }
        for u in Usuario.select()
    ])

# AVALIAÇÕES
@app.route("/avaliacoes", methods=["POST"])
@db_session
def criar_avaliacao():
    data = request.json
    filme = Filme.get(id=data["filme_id"])
    usuario = Usuario.get(id=data["usuario_id"])
    if not filme or not usuario:
        return {"error": "Filme ou Usuário inválido"}, 400
    avaliacao = Avaliação(nota=data["nota"], comentario=data["comentario"], filme=filme, usuario=usuario)
    return jsonify({"id": avaliacao.id})

@app.route("/avaliacoes", methods=["GET"])
@db_session
def listar_avaliacoes():
    return jsonify([
        {
            "id": a.id,
            "nota": a.nota,
            "comentario": a.comentario,
            "filme": a.filme.titulo,
            "usuario": a.usuario.nome
        }
        for a in Avaliação.select()
    ])

# CATEGORIAS
@app.route("/categorias", methods=["POST"])
@db_session
def criar_categoria():
    data = request.json
    categoria = Categoria(nome=data["nome"])
    return jsonify({"id": categoria.id})

@app.route("/categorias", methods=["GET"])
@db_session
def listar_categorias():
    return jsonify([
        {
            "id": c.id,
            "nome": c.nome,
            "filmes": [f.titulo for f in c.filmes]
        }
        for c in Categoria.select()
    ])

# AUTORES
@app.route("/autores", methods=["POST"])
@db_session
def criar_autor():
    data = request.json
    filme = Filme.get(id=data["filme_id"])
    if not filme:
        return {"error": "Filme inválido"}, 400
    autor = Autor(nome=data["nome"], filme=filme, biografia=data["biografia"])
    return jsonify({"id": autor.id})

@app.route("/autores", methods=["GET"])
@db_session
def listar_autores():
    return jsonify([
        {
            "id": a.id,
            "nome": a.nome,
            "filme": a.filme.titulo,
            "biografia": a.biografia
        }
        for a in Autor.select()
    ])

if __name__ == "__main__":
    app.run(debug=True)
