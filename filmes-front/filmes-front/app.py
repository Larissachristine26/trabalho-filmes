from flask import Flask, request, jsonify
from flask_cors import CORS
from pony.orm import db_session, select
from pony.orm import Database, Required, Set, PrimaryKey

db = Database()

# Classes  ajeitar a api pra trazer separado o conteudo e os resultados para que não / é importante instalar a extensão sqlite
class Filme(db.Entity):
    id = PrimaryKey(int, auto=True)
    titulo = Required(str)
    genero = Required(str)
    ano = Required(int)
    sinopse = Required(str)
    avaliacoes = Set("Avaliacao")
    categoria = Set("Categoria")
    autores = Set("Autor")  

class Usuario(db.Entity):
    id = PrimaryKey(int, auto=True)
    nome = Required(str)
    email = Required(str)
    senha = Required(str)
    avaliacoes = Set("Avaliacao")

class Avaliacao(db.Entity):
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

@app.route("/")
def home():
    return ("Backend de filmes ok")

# FILMES - POST
@app.route("/filmes", methods=["POST"])
@db_session
def criar_filme():
    data = request.json
    filme = Filme(titulo=data["titulo"], genero=data["genero"], ano=data["ano"], sinopse=data["sinopse"])
    db.commit()
    db.flush()
    print("Id:", filme.id)
    return jsonify({"id": filme.id})

# FILMES - GET
@app.route("/filmes", methods=["GET"])
@db_session
def listar_filmes():
    try:
        filmes = [
            {
                "id": f.id,
                "titulo": f.titulo,
                "genero": f.genero,
                "ano": f.ano,
                "sinopse": f.sinopse
            }
            for f in list(Filme.select())
        ]
        return jsonify({"resultado": "ok", "conteudo": filmes})
    except Exception as e:
        return jsonify({"resultado": "erro", "mensagem": str(e)}), 500


@app.route("/filmes/<int:id>", methods=["DELETE"])
@db_session
def deletar_filme(id):
    filme = Filme.get(id=id)
    if not filme:
        return {"error": "Filme não encontrado"}, 404
    filme.delete()
    return {"success": True}

# USUÁRIOS - POST
@app.route("/usuarios", methods=["POST"])
@db_session
def criar_usuario():
    try:
        data = request.json
        usuario = Usuario(nome=data["nome"], email=data["email"], senha=data["senha"])
        db.commit()
        db.flush()
        #return jsonify({"id": usuario.id})
        return jsonify({"resultado": "ok", "conteudo": usuario.id})
    except Exception as e:
        return jsonify({"resultado": "erro", "mensagem": str(e)}), 500

# USUARIOS - GET
@app.route("/usuarios", methods=["GET"])
@db_session
def listar_usuarios():
    try:
        usuarios = [
            {
                "id": u.id,
                "nome": u.nome,
                "email": u.email
            }
            for u in list(Usuario.select())
        ]
        return jsonify({"resultado": "ok", "conteudo": usuarios})
    except Exception as e:
        return jsonify({"resultado": "erro", "mensagem": str(e)}), 500


# AVALIAÇÕES - POST
@app.route("/avaliacoes", methods=["POST"])
@db_session
def criar_avaliacao():
    data = request.json
    filme = Filme.get(id=data["filme_id"])
    usuario = Usuario.get(id=data["usuario_id"])
    if not filme or not usuario:
        return {"error": "Filme ou Usuário inválido"}, 400
    avaliacao = Avaliacao(nota=data["nota"], comentario=data["comentario"], filme=filme, usuario=usuario)
    db.commit()
    db.flush()
    return jsonify({"id": avaliacao.id})

#AVALIACOES - GET
@app.route("/avaliacoes", methods=["GET"])
@db_session
def listar_avaliacoes():
    try:
        avaliacoes = [
            {
                "id": a.id,
                "nota": a.nota,
                "comentario": a.comentario,
                "filme": a.filme.titulo,
                "usuario": a.usuario.nome
            }
            for a in list(Avaliacao.select())
        ]
        return jsonify({"resultado": "ok", "conteudo": avaliacoes})
    except Exception as e:
        return jsonify({"resultado": "erro", "mensagem": str(e)}), 500


# CATEGORIAS - POST
@app.route("/categorias", methods=["POST"])
@db_session
def criar_categoria():
    data = request.json
    categoria = Categoria(nome=data["nome"])
    db.commit()
    db.flush()
    return jsonify({"id": categoria.id})

#CATEGORIAS - GET
@app.route("/categorias", methods=["GET"])
@db_session
def listar_categorias():
    try:
        categorias = [
            {
                "id": c.id,
                "nome": c.nome,
                "filmes": [f.titulo for f in c.filmes]
            }
            for c in list(Categoria.select())
        ]
        return jsonify({"resultado": "ok", "conteudo": categorias})
    except Exception as e:
        return jsonify({"resultado": "erro", "mensagem": str(e)}), 500


# AUTORES - POST
@app.route("/autores", methods=["POST"])
@db_session
def criar_autor():
    data = request.json
    filme = Filme.get(id=data["filme_id"])
    if not filme:
        return {"error": "Filme inválido"}, 400
    autor = Autor(nome=data["nome"], filme=filme, biografia=data["biografia"])
    db.commit()
    db.flush()
    return jsonify({"id": autor.id})

#AUTORES - GET
@app.route("/autores", methods=["GET"])
@db_session
def listar_autores():
    try:
        autores = [
            {
                "id": a.id,
                "nome": a.nome,
                "filme": a.filme.titulo,
                "biografia": a.biografia
            }
            for a in list(Autor.select())
        ]
        return jsonify({"resultado": "ok", "conteudo": autores})
    except Exception as e:
        return jsonify({"resultado": "erro", "mensagem": str(e)}), 500


if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0")
