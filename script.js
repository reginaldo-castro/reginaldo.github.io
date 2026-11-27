const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

const setMenuOpen = (isOpen) => {
    if (!menuToggle || !navLinks) return;

    navLinks.classList.toggle('nav-active', isOpen);
    document.body.classList.toggle('menu-open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');

    const icon = menuToggle.querySelector('i');
    if (icon) {
        icon.classList.toggle('fa-bars', !isOpen);
        icon.classList.toggle('fa-xmark', isOpen);
    }
};

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
    });

    navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') setMenuOpen(false);
    });
}

const currentYear = document.querySelector('#current-year');
if (currentYear) currentYear.textContent = new Date().getFullYear();

if (window.gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const introItems = document.querySelectorAll('.hero-copy > .eyebrow, .hero-copy > h1, .hero-copy > h2, .hero-copy > .hero-description, .hero-copy > .cta-buttons, .hero-meta');

    window.gsap.timeline({ defaults: { duration: 0.65, ease: 'power3.out' } })
        .from(introItems, { y: 18, autoAlpha: 0, stagger: 0.08 })
        .from('.portrait-frame', { y: 14, autoAlpha: 0, duration: 0.75 }, 0.18);
}

const form = document.querySelector('#contact-form');

const showToast = (message, isError = false) => {
    document.querySelector('.toast')?.remove();

    const toast = document.createElement('div');
    toast.className = `toast${isError ? ' toast-error' : ''}`;
    toast.setAttribute('role', isError ? 'alert' : 'status');
    toast.setAttribute('aria-live', isError ? 'assertive' : 'polite');

    const icon = document.createElement('i');
    icon.className = `fas ${isError ? 'fa-circle-exclamation' : 'fa-circle-check'}`;
    icon.setAttribute('aria-hidden', 'true');

    const text = document.createElement('span');
    text.textContent = message;
    toast.append(icon, text);
    document.body.appendChild(toast);

    window.requestAnimationFrame(() => toast.classList.add('show'));
    window.setTimeout(() => {
        toast.classList.remove('show');
        window.setTimeout(() => toast.remove(), 200);
    }, 4000);
};

if (form) {
    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        const button = form.querySelector('button[type="submit"]');
        if (!button) return;

        const originalContent = button.innerHTML;
        button.innerHTML = '<i class="fas fa-spinner fa-spin" aria-hidden="true"></i> Enviando...';
        button.disabled = true;

        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: new FormData(form),
                headers: { Accept: 'application/json' }
            });

            if (!response.ok) {
                showToast('Não foi possível enviar sua mensagem. Tente novamente.', true);
                return;
            }

            showToast('Mensagem enviada com sucesso!');
            form.reset();
        } catch {
            showToast('Erro de conexão. Verifique sua internet e tente novamente.', true);
        } finally {
            button.innerHTML = originalContent;
            button.disabled = false;
        }
    });
}
