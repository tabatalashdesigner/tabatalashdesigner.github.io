const elementsToReveal = document.querySelectorAll(
    '.sobre-card, .procedimento-card, .transformacoes-text, .transformacoes-collage, .contato-info, .contato-card'
);

elementsToReveal.forEach((element) => {
    element.classList.add('reveal');
});

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    },
    {
        threshold: 0.15
    }
);

elementsToReveal.forEach((element) => {
    observer.observe(element);
});

/* WhatsApp */

const whatsappButton = document.getElementById('whatsappButton');

whatsappButton.addEventListener('click', (event) => {
    event.preventDefault();

    const numero = '5541988300932';

    const mensagem =
        'Olá, Tabata! Vim pelo seu site e gostaria de consultar os horários disponíveis para agendar meu atendimento.';

    const link =
        `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;

    window.open(link, '_blank');
});