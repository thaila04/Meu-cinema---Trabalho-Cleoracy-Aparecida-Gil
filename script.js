// ── FUNÇÃO 1: Busca de filmes em tempo real ──
function buscarFilme() {
  const termo = document.getElementById('busca').value.toLowerCase();
  const cards = document.querySelectorAll('.card');
  let encontrou = false;

  cards.forEach(function (card) {
    const titulo = card.querySelector('h3').textContent.toLowerCase();
    if (titulo.includes(termo)) {
      card.classList.remove('oculto');
      encontrou = true;
    } else {
      card.classList.add('oculto');
    }
  });

  const semResultado = document.getElementById('sem-resultado');
  semResultado.style.display = encontrou ? 'none' : 'block';
}

// ── FUNÇÃO 2: Notificação ao curtir um filme ──
function curtir(titulo) {
  const toast = document.getElementById('toast');
  toast.textContent = '❤️ Você curtiu: ' + titulo;
  toast.classList.add('show');
  setTimeout(function () {
    toast.classList.remove('show');
  }, 2800);
}

// ── FUNÇÃO 3: Validação e envio do formulário de contato ──
function enviarMensagem(e) {
  e.preventDefault();
  const nome = document.getElementById('nome').value;
  document.getElementById('formulario').style.display = 'none';
  document.getElementById('texto-sucesso').textContent =
    'Obrigado, ' + nome + '! Responderei sua mensagem em breve.';
  document.getElementById('sucesso').style.display = 'block';
}
