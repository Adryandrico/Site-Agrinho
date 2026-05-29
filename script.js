document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Menu Mobile (Hambúrguer) ---
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    mobileMenu.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Fecha o menu ao clicar em qualquer link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });


    // --- 2. Animação de Números Subindo (Contador) ---
    const counters = document.querySelectorAll('.counter');
    const speed = 100; // Quanto menor, mais rápido

    const startCounter = (counter) => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;
        const inc = target / speed;

        if (count < target) {
            counter.innerText = Math.ceil(count + inc);
            setTimeout(() => startCounter(counter), 20);
        } else {
            counter.innerText = target;
        }
    };

    // Ativa o contador apenas quando a seção estiver visível na tela
    const observerOptions = {
        threshold: 0.5 // Dispara quando 50% da seção estiver visível
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const targetCounter = entry.target.querySelector('.counter');
                // Se houver contadores dentro do elemento interceptado
                entry.target.querySelectorAll('.counter').forEach(counter => startCounter(counter));
                observer.unobserve(entry.target); // Para de observar após rodar a animação
            }
        });
    }, observerOptions);

    // Observa a seção de estatísticas
    const statsSection = document.querySelector('.sobre');
    if(statsSection) {
        observer.observe(statsSection);
    }


    // --- 3. Validação e Envio do Formulário de Contato ---
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Impede o recarregamento da página

        // Captura os dados inseridos
        const nome = document.getElementById('nome').value;
        const email = document.getElementById('email').value;
        const mensagem = document.getElementById('mensagem').value;

        // Simulação de envio bem-sucedido
        formMessage.style.color = '#2e7d32';
        formMessage.innerText = `Obrigado, ${nome}! Sua mensagem foi enviada com sucesso. Nossa equipe entrará em contato em breve.`;

        // Limpa o formulário
        contactForm.reset();

        // Limpa a mensagem de sucesso após 5 segundos
        setTimeout(() => {
            formMessage.innerText = '';
        }, 5000);
    });
});
