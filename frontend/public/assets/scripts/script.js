// ==========================================
// 1. CONTROLE DE ACESSO (ADMIN vs CLIENTE)
// ==========================================

// Roda assim que a página carrega
document.addEventListener('DOMContentLoaded', () => {
    verificarAcesso();
});

function verificarAcesso() {
    const user = JSON.parse(localStorage.getItem('usuarioLogado'));

    if (user && user.nivel_acesso === 'admin') {
        // Se for admin, adiciona a classe no body que libera os botões
        document.body.classList.add('modo-admin');
        console.log("Olá, mestre! Modo Admin ativado.");
    }
}

document.addEventListener('DOMContentLoaded', verificarAcesso);

// ==========================================
// 2. LÓGICA DE CADASTRO
// ==========================================

const formCadastro = document.getElementById('form-cadastro');

if (formCadastro) {
    formCadastro.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData);

        // Forçamos o nível 'cliente' para cadastros via site
        data.nivel_acesso = 'cliente';

        try {
            const response = await fetch('http://localhost:3000/api/usuarios', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            if (response.ok) {
                alert('Cadastro realizado! Agora faça seu login.');
                window.location.href = 'login.html';
            } else {
                alert('Erro ao cadastrar. Verifique os dados.');
            }
        } catch (err) {
            console.error('Erro ao cadastrar:', err);
        }
    });
}

// ==========================================
// 3. LÓGICA DE LOGIN
// ==========================================

const loginForm = document.querySelector('form');

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault(); // Impede a página de recarregar

    // Pega os valores dos inputs usando os IDs que estão no seu HTML
    const usuario = document.getElementById('login-usuario').value;
    const senha = document.getElementById('login-senha').value;

    try {
        const response = await fetch('http://localhost:3001/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ usuario, senha }) // Enviando 'usuario' em vez de 'email'
        });

        const data = await response.json();

        if (response.ok) {
            // Salva quem logou pra gente usar depois
            localStorage.setItem('usuarioLogado', JSON.stringify(data.usuario));

            if (data.usuario.nivel_acesso === 'admin') {
                alert(`Salve, ${data.usuario.nome}! Entrando no Painel Admin...`);
                window.location.href = 'index.html';
            } else {
                alert(`Bem-vindo, ${data.usuario.nome}!`);
                window.location.href = 'index.html';
            }
        } else {
            alert(data.error || 'Erro ao logar!');
        }
    } catch (err) {
        console.error('Erro na requisição:', err);
        alert('Servidor fora do ar, mano!');
    }
});