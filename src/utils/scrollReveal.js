/**
 * Scroll Reveal Animation Controller
 * Automatically animates elements when they enter the viewport
 */

class ScrollReveal {
    constructor(options = {}) {
        this.options = {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px',
            ...options
        };

        this.observer = null;
        this.init();
    }

    init() {
        // Create Intersection Observer
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                }
            });
        }, this.options);

        // Observe all elements with animation classes
        this.observeElements();

        // Animar elementos já visíveis imediatamente
        setTimeout(() => {
            this.animateVisibleElements();
        }, 100);
    }

    observeElements() {
        const animationClasses = [
            '.fade-in',
            '.slide-up',
            '.slide-right',
            '.slide-left',
            '.zoom-in',
            '.scale-up'
        ];

        animationClasses.forEach(className => {
            const elements = document.querySelectorAll(className);
            elements.forEach(element => {
                this.observer.observe(element);
            });
        });
    }

    // Animar elementos que já estão na viewport no carregamento
    animateVisibleElements() {
        const animationClasses = [
            '.fade-in',
            '.slide-up',
            '.slide-right',
            '.slide-left',
            '.zoom-in',
            '.scale-up'
        ];

        animationClasses.forEach(className => {
            const elements = document.querySelectorAll(className);
            elements.forEach(element => {
                const rect = element.getBoundingClientRect();
                const isVisible = rect.top < window.innerHeight && rect.bottom > 0;

                if (isVisible && !element.classList.contains('animated')) {
                    element.classList.add('animated');
                }
            });
        });
    }

    // Método para adicionar novos elementos dinamicamente
    observe(element) {
        if (this.observer && element) {
            this.observer.observe(element);
        }
    }

    // Método para parar de observar
    unobserve(element) {
        if (this.observer && element) {
            this.observer.unobserve(element);
        }
    }

    // Destruir observer
    destroy() {
        if (this.observer) {
            this.observer.disconnect();
        }
    }
}

// Inicializar quando o DOM estiver pronto
if (typeof window !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
        window.scrollReveal = new ScrollReveal({
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });
    });
}

export default ScrollReveal;
