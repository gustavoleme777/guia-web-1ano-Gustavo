// Arquivo JavaScript principal
console.log('JavaScript carregado com sucesso!');
document.addEventListener('DOMContentLoaded', function() {
	const btn = document.getElementById('btn');
	const msg = document.getElementById('mensagem');
	const cardBtns = document.querySelectorAll('.card-btn');
	const cardInfo = document.getElementById('card-info');
	const cards = document.querySelectorAll('.card');

	// Efeito animado no botão principal
	if (btn && msg) {
		btn.addEventListener('mouseenter', function() {
			btn.style.transform = 'scale(1.1)';
		});
		btn.addEventListener('mouseleave', function() {
			btn.style.transform = 'scale(1)';
		});
		btn.addEventListener('click', function() {
			msg.textContent = 'Ótimo! Você está pronto para aprender desenvolvimento web.';
			msg.style.background = '#e0f7fa';
			msg.style.borderRadius = '8px';
			msg.style.padding = '0.5rem 1rem';
			setTimeout(function() {
				msg.textContent = '';
				msg.style.background = 'none';
				msg.style.padding = '0';
			}, 3000);
		});
	}

	// Detalhes dos cards
	const cardDetails = {
		'HTML': '<strong>HTML</strong> é a linguagem de marcação usada para estruturar o conteúdo da web. <br>Use tags semânticas para acessibilidade e SEO.<br><span style="color:#2563EB">Dica: Use <code>&lt;header&gt;</code>, <code>&lt;main&gt;</code> e <code>&lt;footer&gt;</code> para organizar!</span>',
		'CSS': '<strong>CSS</strong> permite estilizar páginas, criar layouts responsivos e animações.<br>Experimente Flexbox e Grid!<br><span style="color:#10B981">Dica: Use <code>display: flex</code> e <code>display: grid</code> para layouts modernos.</span>',
		'JavaScript': '<strong>JavaScript</strong> adiciona interatividade, manipula elementos e conecta APIs.<br>Explore eventos e funções!<br><span style="color:#F59E42">Dica: Use <code>addEventListener</code> para capturar ações do usuário.</span>'
	};

	// Animação nos cards ao clicar
	cardBtns.forEach(function(btn) {
		btn.addEventListener('click', function(e) {
			const card = btn.closest('.card');
			const type = card.getAttribute('data-card');
			cardInfo.innerHTML = cardDetails[type] || '';
			cardInfo.style.display = 'block';
			cardInfo.classList.add('active-info');
			cards.forEach(c => c.classList.remove('active-card'));
			card.classList.add('active-card');
			setTimeout(function() {
				cardInfo.classList.remove('active-info');
			}, 1200);
		});
	});
});
