const express = require('express');
const cors = require('cors');
const multer = require('multer'); 
const path = require('path');    
const db = require('./config/db'); 

const app = express();

// Configurações Iniciais
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads')); 

// 1. Configuração do Multer (Upload de Fotos)
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/products'); 
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });

// Rota de teste para não aparecer "Não foi possível obter /"
app.get('/', (req, res) => {
    res.send('API do E-commerce rodando!');
});

// ==========================================
// 2. ROTAS DE PRODUTOS
// ==========================================

// BUSCAR TODOS OS PRODUTOS (GET)
app.get('/api/produtos', async (req, res) => {
    try {
        const result = await db.query('SELECT * FROM produtos');
        res.json(result.rows);
    } catch (err) {
        console.error("Erro ao buscar:", err);
        res.status(500).json({ error: "Erro ao buscar produtos" });
    }
});

// CADASTRAR PRODUTO (POST)
app.post('/api/produtos', upload.single('imagem'), async (req, res) => {
    try {
        const { nome, preco, tecido } = req.body;
        const imagem_url = req.file ? req.file.filename : null;

        const novoProduto = await db.query(
            'INSERT INTO produtos (nome, preco, tecido, imagem) VALUES ($1, $2, $3, $4) RETURNING *',
            [nome, preco, tecido, imagem_url]
        );

        res.json(novoProduto.rows[0]);
    } catch (err) {
        console.error("Erro ao salvar:", err);
        res.status(500).json({ error: "Erro ao salvar produto" });
    }
});

// ==========================================
// 3. ROTA DE LOGIN
// ==========================================

app.post('/api/login', async (req, res) => {
    // 1. Pega o que veio do formulário (o que você digitou no input)
    const { usuario, senha } = req.body;

    try {
        // 2. Busca no banco de dados
        const query = 'SELECT * FROM usuarios WHERE usuario = $1';
        const result = await db.query(query, [usuario]);

        // 3. Verifica se achou alguém
        if (result.rows.length === 0) {
            return res.status(401).json({ error: 'Usuário não encontrado!' });
        }

        const usuarioEncontrado = result.rows[0];

        // 4. Verifica a senha
        if (usuarioEncontrado.senha !== senha) {
            return res.status(401).json({ error: 'Senha incorreta!' });
        }

        // 5. Se deu tudo certo, manda os dados
        res.json({
            message: 'Login realizado com sucesso!',
            usuario: {
                nome: usuarioEncontrado.nome,
                usuario: usuarioEncontrado.usuario,
                nivel_acesso: usuarioEncontrado.nivel_acesso 
            }
        });

    } catch (err) {
        console.error("Erro no login:", err);
        res.status(500).json({ error: 'Erro interno no servidor.' });
    }
});

// ==========================================
// 4. INICIALIZAÇÃO
// ==========================================
const PORTA = 3001;
app.listen(PORTA, () => {
    console.log(`Servidor pronto em http://localhost:${PORTA}`);
});