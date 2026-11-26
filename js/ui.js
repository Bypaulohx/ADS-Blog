window.AdsBlog = window.AdsBlog || {};

(function (AdsBlog) {
    function createIcon(className) {
        const icon = document.createElement('i');
        icon.className = className;
        icon.setAttribute('aria-hidden', 'true');
        return icon;
    }

    function renderCategories(container, categories, active) {
        const fragment = document.createDocumentFragment();

        categories.forEach((category) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = `chip${category === active ? ' is-active' : ''}`;
            button.dataset.action = 'filter-category';
            button.dataset.category = category;
            button.setAttribute('aria-pressed', String(category === active));
            button.textContent = category;
            fragment.append(button);
        });

        container.replaceChildren(fragment);
    }

    function createArticleCard(article) {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'article-card';
        card.dataset.action = 'open-article';
        card.dataset.title = article.title;
        card.setAttribute('aria-label', `Ler: ${article.title}`);

        const image = document.createElement('img');
        image.src = article.image;
        image.alt = `Ilustração do artigo ${article.title}`;
        image.loading = 'lazy';

        const body = document.createElement('span');
        body.className = 'article-card-body';

        const category = document.createElement('span');
        category.className = 'category';
        category.textContent = article.category;

        const title = document.createElement('h3');
        title.textContent = article.title;

        const excerpt = document.createElement('span');
        excerpt.className = 'excerpt';
        excerpt.textContent = article.excerpt;

        const footer = document.createElement('span');
        footer.className = 'card-footer';

        const author = document.createElement('span');
        author.textContent = 'ADS blog';

        const readTime = document.createElement('span');
        readTime.append(createIcon('bi bi-clock'), ` ${article.readTime} min`);

        footer.append(author, readTime);
        body.append(category, title, excerpt, footer);
        card.append(image, body);

        return card;
    }

    function renderArticles(container, articles) {
        const fragment = document.createDocumentFragment();
        articles.forEach((article) => fragment.append(createArticleCard(article)));
        container.replaceChildren(fragment);
    }

    function createPageButton(label, page, options = {}) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = label;
        button.dataset.action = 'page';
        button.dataset.page = String(page);

        if (options.current) button.className = 'is-current';
        if (options.current) button.setAttribute('aria-current', 'page');
        if (options.disabled) button.disabled = true;
        if (options.label) button.setAttribute('aria-label', options.label);

        return button;
    }

    function renderPagination(container, totalPages, currentPage) {
        if (totalPages <= 1) {
            container.replaceChildren();
            return;
        }

        const fragment = document.createDocumentFragment();
        fragment.append(createPageButton('Anterior', currentPage - 1, { disabled: currentPage === 1, label: 'Página anterior' }));

        for (let page = 1; page <= totalPages; page += 1) {
            fragment.append(createPageButton(String(page), page, { current: page === currentPage, label: `Página ${page}` }));
        }

        fragment.append(createPageButton('Próxima', currentPage + 1, { disabled: currentPage === totalPages, label: 'Próxima página' }));
        container.replaceChildren(fragment);
    }

    function showArticle(dialog, article) {
        const image = document.getElementById('dialog-image');
        image.src = article.image;
        image.alt = `Ilustração do artigo ${article.title}`;
        document.getElementById('dialog-category').textContent = article.category;
        document.getElementById('dialog-title').textContent = article.title;
        document.getElementById('dialog-meta').textContent = `${article.readTime} min de leitura · ADS blog`;
        document.getElementById('dialog-text').textContent = `${article.excerpt} O conteúdo completo ainda está em preparação.`;
        dialog.showModal();
    }

    AdsBlog.ui = {
        renderCategories,
        renderArticles,
        renderPagination,
        showArticle
    };
})(window.AdsBlog);
