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

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const runHeroTypewriter = () => {
    const line1 = document.querySelector('#tw-line1');
    const line2 = document.querySelector('#tw-line2');
    if (!line1 || !line2) return;

    const text1 = 'Olá, eu sou';
    const text2 = 'Reginaldo Castro.';

    const velocidadeLinha1 = 85;
    const pausaEntreLinhas = 350;
    const velocidadeLinha2 = 95;

    if (prefersReducedMotion) {
        line1.textContent = text1;
        line2.textContent = text2;
        line1.classList.remove('tw-typing');
        line2.classList.add('tw-typing');
        return;
    }

    line1.textContent = '';
    line2.textContent = '';
    line1.classList.add('tw-typing');
    line2.classList.remove('tw-typing');

    let i = 0;
    let j = 0;

    const typeSecondLine = () => {
        if (j < text2.length) {
            line2.textContent += text2.charAt(j);
            j++;
            window.setTimeout(typeSecondLine, velocidadeLinha2);
        }
    };

    const typeFirstLine = () => {
        if (i < text1.length) {
            line1.textContent += text1.charAt(i);
            i++;
            window.setTimeout(typeFirstLine, velocidadeLinha1);
        } else {
            window.setTimeout(() => {
                // Move o cursor da linha 1 para a linha 2
                line1.classList.remove('tw-typing');
                line2.classList.add('tw-typing');
                typeSecondLine();
            }, pausaEntreLinhas);
        }
    };

    typeFirstLine();
};

runHeroTypewriter();

const drawRGLogo = (container, duration = 2600, baseDelay = 0) => {
    const paths = container.querySelectorAll('.rg-path');
    if (!paths.length) return;

    if (prefersReducedMotion) {
        paths.forEach((path) => (path.style.strokeDashoffset = '0'));
        return;
    }

    paths.forEach((path, index) => {
        path.getAnimations().forEach((anim) => anim.cancel());

        path.animate(
            [
                { strokeDashoffset: 1 },
                { strokeDashoffset: 0 }
            ],
            {
                duration,
                delay: baseDelay + index * 260,
                easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                fill: 'forwards'
            }
        );
    });
};

document.querySelectorAll('.logo-rg-outline, .hero-logo-stage').forEach((logo) => {
    const isHero = logo.classList.contains('hero-logo-stage');

    drawRGLogo(logo, isHero ? 2800 : 2200, isHero ? 150 : 50);

    logo.addEventListener('mouseenter', () => {
        drawRGLogo(logo, isHero ? 2000 : 1500, 0);
    });
});