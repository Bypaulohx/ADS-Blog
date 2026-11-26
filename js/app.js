(function (AdsBlog) {
    const PAGE_SIZE = 6;
    const articles = AdsBlog.articles;

    const elements = {
        navActions: document.getElementById('nav-actions'),
        menuButton: document.querySelector('.menu-toggle'),
        search: document.getElementById('search'),
        clearSearch: document.querySelector('.search-clear'),
        filters: document.getElementById('filters'),
        grid: document.getElementById('articles-grid'),
        empty: document.getElementById('articles-empty'),
        count: document.getElementById('result-count'),
        pagination: document.getElementById('pagination'),
        dialog: document.getElementById('article-dialog'),
        newsletter: document.getElementById('newsletter-form'),
        email: document.getElementById('email'),
        privacy: document.getElementById('privacy'),
        toast: document.getElementById('toast'),
        year: document.getElementById('year')
    };

    const categories = ['Todos', ...new Set(articles.map((article) => article.category))];

    const state = {
        query: '',
        category: 'Todos',
        page: 1,
        toastTimer: null
    };

    function normalize(value) {
        return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    }

    function getFilteredArticles() {
        const term = normalize(state.query.trim());

        return articles.filter((article) => {
            const matchesCategory = state.category === 'Todos' || article.category === state.category;
            const searchable = `${article.title} ${article.category} ${article.excerpt}`;
            return matchesCategory && (!term || normalize(searchable).includes(term));
        });
    }

    function render() {
        const filtered = getFilteredArticles();
        const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
        state.page = Math.min(state.page, totalPages);

        const start = (state.page - 1) * PAGE_SIZE;
        const visible = filtered.slice(start, start + PAGE_SIZE);

        AdsBlog.ui.renderCategories(elements.filters, categories, state.category);
        AdsBlog.ui.renderArticles(elements.grid, visible);
        AdsBlog.ui.renderPagination(elements.pagination, totalPages, state.page);

        elements.empty.hidden = filtered.length > 0;
        elements.count.textContent = `${filtered.length} ${filtered.length === 1 ? 'artigo' : 'artigos'}`;
        elements.clearSearch.hidden = elements.search.value.length === 0;
    }

    function setMenu(open) {
        elements.navActions.classList.toggle('is-open', open);
        elements.menuButton.setAttribute('aria-expanded', String(open));
        elements.menuButton.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    }

    function showToast(message) {
        clearTimeout(state.toastTimer);
        elements.toast.textContent = message;
        elements.toast.hidden = false;

        requestAnimationFrame(() => elements.toast.classList.add('is-visible'));

        state.toastTimer = setTimeout(() => {
            elements.toast.classList.remove('is-visible');
            elements.toast.hidden = true;
        }, 3200);
    }

    function openArticle(title) {
        const article = articles.find((item) => item.title === title);
        if (article) AdsBlog.ui.showArticle(elements.dialog, article);
    }

    function handleAction(action, trigger) {
        switch (action) {
            case 'toggle-menu':
                setMenu(!elements.navActions.classList.contains('is-open'));
                break;
            case 'clear-search':
                elements.search.value = '';
                state.query = '';
                state.page = 1;
                render();
                elements.search.focus();
                break;
            case 'login':
                showToast('A área de login ainda não está disponível neste projeto de estudo.');
                break;
            case 'open-featured':
                openArticle(articles[0].title);
                break;
            case 'open-article':
                openArticle(trigger.dataset.title);
                break;
            case 'close-dialog':
                elements.dialog.close();
                break;
            case 'filter-category':
                state.category = trigger.dataset.category;
                state.page = 1;
                render();
                setMenu(false);
                document.getElementById('artigos').scrollIntoView({ behavior: 'smooth' });
                break;
            case 'page':
                state.page = Number(trigger.dataset.page);
                render();
                document.getElementById('artigos').scrollIntoView({ behavior: 'smooth' });
                break;
            case 'subscribe':
                document.getElementById('newsletter').scrollIntoView({ behavior: 'smooth' });
                elements.email.focus({ preventScroll: true });
                break;
            case 'contact':
                showToast('O canal de contato ainda não está disponível neste projeto de estudo.');
                break;
        }
    }

    document.addEventListener('click', (event) => {
        const actionElement = event.target.closest('[data-action]');
        if (actionElement) {
            handleAction(actionElement.dataset.action, actionElement);
            return;
        }

        if (!event.target.closest('.nav-actions') && !event.target.closest('.menu-toggle')) {
            setMenu(false);
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') setMenu(false);
    });

    elements.search.addEventListener('input', () => {
        state.query = elements.search.value;
        state.page = 1;
        render();
    });

    elements.newsletter.addEventListener('submit', (event) => {
        event.preventDefault();

        if (!elements.email.validity.valid) {
            showToast('Informe um e-mail válido para continuar.');
            elements.email.focus();
            return;
        }

        if (!elements.privacy.checked) {
            showToast('Aceite as políticas de privacidade para continuar.');
            elements.privacy.focus();
            return;
        }

        showToast('Inscrição registrada neste projeto de estudo.');
        elements.newsletter.reset();
    });

    elements.dialog.addEventListener('click', (event) => {
        if (event.target === elements.dialog) elements.dialog.close();
    });

    render();
    elements.year.textContent = String(new Date().getFullYear());
})(window.AdsBlog);
