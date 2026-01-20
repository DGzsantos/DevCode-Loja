async function carregarProdutos() {
    try {
        const response = await fetch('http://localhost:3001/api/produtos');
        const produtos = await response.json();
        
        const container = document.getElementById('produtos');
        if (!container) return; // Evita erro se o container não existir na página

        container.innerHTML = ''; 

        produtos.forEach(prod => {
            const imageUrl = prod.imagem
                ? `http://localhost:3001/uploads/products/${prod.imagem}`
                : 'assets/img/placeholder.png';

                container.innerHTML += `
                    <div class="produto-card">
                        <img src="http://localhost:3001/uploads/products/${prod.imagem}" alt="${prod.nome}">
                        <div class="info">
                            <p class="nome">${prod.nome}</p>
                            <div class="sub-info">
                                <p class="feedback">feedback</p>
                                <p class="preco">R$ ${prod.preco}</p>
                            </div>
                            <div class="container-carrinho">
                                <button class="btn-carrinho">Adicionar ao carrinho</button>
                            </div>
                            <div class="admin-only admin-controls">
                                <button onclick="editarProduto(${prod.id})" class="btn-edit">Editar</button>
                                <button onclick="removerProduto(${prod.id})" class="btn-delete">Remover</button>
                            </div>
                        </div>
                    </div>
                `;
        });

        // Chama a função que a gente fez antes para mostrar os botões de Admin se estiver logado
        if (typeof verificarAcesso === "function") verificarAcesso();

    } catch (err) {
        console.error("Erro ao carregar a vitrine:", err);
    }
}

document.addEventListener('DOMContentLoaded', carregarProdutos);