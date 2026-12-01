const express = require("express")
const { DatabaseSync } = require("node:sqlite")

const PORTA = process.env.PORT || 3010

const app = express()
app.use(express.json())
app.use(express.static(__dirname))

const db = new DatabaseSync("sushi.db")

db.exec(`
    CREATE TABLE IF NOT EXISTS carrinho(
    id              INTEGER PRIMARY KEY,
    nome            TEXT        NOT NULL,
    preco           REAL        NOT NULL,
    imagem          TEXT,
    quantidade      INTEGER     NOT NULL    
    )
`);

db.exec(`
    CREATE TABLE IF NOT EXISTS produtos(
    id              INTEGER PRIMARY KEY,
    nome            TEXT        NOT NULL,
    descricao       TEXT        NOT NULL,
    preco           REAL        NOT NULL,
    imagem          TEXT
    )
`);

const produtos = [
    {
        id: 1,
        nome: "Combinado Sakura",
        descricao: "20 peças entre niguiris, uramakis e hossomakis.",
        preco: 64.9,
        imagem: "https://images.pexels.com/photos/8471724/pexels-photo-8471724.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
        id: 2,
        nome: "Combinado do Chef",
        descricao: "40 peças variadas com a seleção especial do sushiman.",
        preco: 119.9,
        imagem: "https://images.pexels.com/photos/10562410/pexels-photo-10562410.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
        id: 3,
        nome: "Temaki de Salmão",
        descricao: "Cone de alga com arroz, salmão fresco e cebolinha.",
        preco: 29.9,
        imagem: "https://images.pexels.com/photos/13869890/pexels-photo-13869890.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
        id: 4,
        nome: "Hot Roll",
        descricao: "10 unidades de sushi empanado e frito, com molho tarê.",
        preco: 28.9,
        imagem: "https://images.pexels.com/photos/17308502/pexels-photo-17308502.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
        id: 5,
        nome: "Uramaki Califórnia",
        descricao: "8 unidades com kani, pepino e ovas.",
        preco: 26.9,
        imagem: "https://images.pexels.com/photos/10692544/pexels-photo-10692544.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
        id: 6,
        nome: "Sashimi de Salmão",
        descricao: "10 fatias de salmão fresco, servidas com shoyu.",
        preco: 39.9,
        imagem: "https://images.pexels.com/photos/38101003/pexels-photo-38101003.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
        id: 7,
        nome: "Yakisoba de Camarão",
        descricao: "Macarrão salteado com camarão, legumes e molho especial.",
        preco: 42.9,
        imagem: "https://images.pexels.com/photos/3727197/pexels-photo-3727197.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
        id: 8,
        nome: "Guioza",
        descricao: "6 unidades de pastel japonês grelhado e recheado.",
        preco: 24.9,
        imagem: "https://images.pexels.com/photos/4846376/pexels-photo-4846376.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
        id: 9,
        nome: "Chá Verde Gelado",
        descricao: "Matchá gelado servido com cubos de gelo.",
        preco: 12.0,
        imagem: "https://images.pexels.com/photos/6249729/pexels-photo-6249729.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
        id: 10,
        nome: "Chá Verde Quente",
        descricao: "Chá verde japonês preparado na hora.",
        preco: 9.0,
        imagem: "https://images.pexels.com/photos/30307112/pexels-photo-30307112.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
]

const inserirProduto = db.prepare(
    "INSERT OR REPLACE INTO produtos (id, nome, descricao, preco, imagem) VALUES (?, ?, ?, ?, ?)"
);

for (const produto of produtos) {
    inserirProduto.run(produto.id, produto.nome, produto.descricao, produto.preco, produto.imagem)
}

app.get("/api/produtos", (req, res) => {
    const lista = db.prepare("SELECT * FROM produtos").all()
    res.json(lista)
})

app.get("/api/carrinho", (req, res) => {
    const itens = db.prepare("SELECT * FROM carrinho").all()
    res.json(itens)
})

app.put("/api/carrinho", (req, res) => {
    const itens = req.body
    db.exec("DELETE FROM carrinho")
    const inserir = db.prepare(
        "INSERT INTO carrinho (id, nome, preco, imagem, quantidade) VALUES (?, ?, ?, ?, ?)"
    );

    for (const item of itens) {
        inserir.run(item.id, item.nome, item.preco, item.imagem, item.quantidade)
    }
    res.json({ ok: true })
})

app.listen(PORTA, (erro) => {
    if (erro) {
        console.error(`Não foi possivel iniciar na porta ${PORTA}: ${erro.message}`)
        return
    }
    console.log(`Sakura Sushi rodando em http://localhost:${PORTA}`)
})