-- 1. Limpa tudo para começar do zero (CUIDADO: apaga os dados!)
DROP TABLE IF EXISTS variantes;
DROP TABLE IF EXISTS produtos;
DROP TABLE IF EXISTS usuarios;

-- 2. Cria a Tabela de Produtos (Agora com a coluna IMAGEM que faltava!)
CREATE TABLE produtos (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    descricao TEXT,
    preco DECIMAL(10,2) NOT NULL,
    tecido VARCHAR(100),
    imagem VARCHAR(255),
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Cria a Tabela de Usuários (Com o campo USUARIO que seu formulário pede!)
CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    usuario VARCHAR(50) UNIQUE NOT NULL, -- O nick/user do formulário
    email VARCHAR(100) UNIQUE NOT NULL,
    senha VARCHAR(255) NOT NULL,
    nivel_acesso VARCHAR(20) DEFAULT 'cliente'
);

-- 4. Cria o seu usuário Admin de uma vez
INSERT INTO usuarios (nome, usuario, email, senha, nivel_acesso)
VALUES ('Douglas', 'adm', 'admin@email.com', '123456', 'admin');

-- 5. Já deixa a primeira camiseta cadastrada com a imagem
INSERT INTO produtos (nome, preco, tecido, imagem)
VALUES ('Camiseta DevCode', 89.90, 'Algodão Pima', 'camisa01.jpg');