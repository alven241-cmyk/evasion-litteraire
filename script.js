// DONNÉES SIMULÉES (pour démonstration sans backend)
let stories = [
    {
        id: 1,
        title: "Le Secret des Ombres",
        genre: "mystere",
        content: "Dans les ruelles brumeuses de Paris, un détective découvre une conspiration qui dépasse son imagination. Chaque ombre cache un secret, chaque murmure pourrait être un indice. Mais la vérité qu'il va dévoiler changera à jamais sa perception de la réalité...",
        author: "Marie L.",
        date: "2026-04-20",
        likes: 45,
        views: 234
    },
    {
        id: 2,
        title: "L'Étoile et le Voyageur",
        genre: "science-fiction",
        content: "Lorsque Léo découvre une mystérieuse étoile filante dans son jardin, il ne se doute pas qu'elle renferme un secret vieux de plusieurs millénaires. Commence alors une aventure interstellaire qui le mènera aux confins de l'univers.",
        author: "Thomas R.",
        date: "2026-04-18",
        likes: 89,
        views: 567
    },
    {
        id: 3,
        title: "Sous les Cieux de Provence",
        genre: "romance",
        content: "Entre les champs de lavande et les marchés provençaux, Élodie va rencontrer l'amour là où elle ne l'attendait pas. Une histoire douce et ensoleillée qui réchauffe le cœur.",
        author: "Sophie B.",
        date: "2026-04-15",
        likes: 234,
        views: 1234
    },
    {
        id: 4,
        title: "Le Dernier Dragon",
        genre: "fantasy",
        content: "Dans un royaume où la magie a disparu, une jeune elfe nommée Aria découvre qu'elle est la dernière à pouvoir communiquer avec les dragons. Elle devra sauver son monde d'une menace ancienne.",
        author: "Alexandre L.",
        date: "2026-04-12",
        likes: 156,
        views: 892
    },
    {
        id: 5,
        title: "Vertiges Nocturnes",
        genre: "mystere",
        content: "Chaque nuit, Lucie fait le même rêve. Un homme masqué, une forêt mystérieuse et un secret enfoui depuis des siècles. Mais quand les rêves commencent à influencer la réalité, elle doit percer le mystère avant qu'il ne soit trop tard.",
        author: "Julie M.",
        date: "2026-04-10",
        likes: 67,
        views: 445
    }
];

let currentUser = null;
let currentFilter = "all";
let nextId = 6;

// ==================== INITIALISATION ====================
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initThemeToggle();
    initHeroButtons();
    initWriteForm();
    initFilters();
    initProfile();
    initModal();
    updateStats();
    displayStories();
    animateNumbers();
    loadUserData();
});

// ==================== NAVIGATION ====================
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinksContainer = document.querySelector('.nav-links');
    
    // Navigation principale
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('data-section');
            
            // Mettre à jour les classes actives
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            sections.forEach(section => {
                section.classList.remove('active-section');
                if (section.id === targetId) {
                    section.classList.add('active-section');
                }
            });
            
            // Fermer le menu mobile si ouvert
            if (navLinksContainer.classList.contains('mobile-open')) {
                navLinksContainer.classList.remove('mobile-open');
            }
            
            // Scroll en haut
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });
    
    // Menu mobile
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinksContainer.classList.toggle('mobile-open');
        });
    }
}

// ==================== THÈME SOMBRE/CLAIR ====================
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
    
    themeToggle.addEventListener('click', () => {
        const isDark = document.body.getAttribute('data-theme') === 'dark';
        if (isDark) {
            document.body.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        } else {
            document.body.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }
    });
}

// ==================== BOUTONS HERO ====================
function initHeroButtons() {
    const startWriting = document.getElementById('heroStartWriting');
    const explore = document.getElementById('heroExplore');
    
    if (startWriting) {
        startWriting.addEventListener('click', () => {
            document.querySelector('[data-section="ecrire"]').click();
        });
    }
    
    if (explore) {
        explore.addEventListener('click', () => {
            document.querySelector('[data-section="bibliotheque"]').click();
        });
    }
}

// ==================== FORMULAIRE D'ÉCRITURE ====================
function initWriteForm() {
    const titleInput = document.getElementById('storyTitle');
    const contentInput = document.getElementById('storyContent');
    const publishBtn = document.getElementById('publishStoryBtn');
    const clearBtn = document.getElementById('clearFormBtn');
    const titleCount = document.getElementById('titleCount');
    const contentCount = document.getElementById('contentCount');
    
    // Compteurs de caractères
    if (titleInput) {
        titleInput.addEventListener('input', () => {
            titleCount.textContent = titleInput.value.length;
        });
    }
    
    if (contentInput) {
        contentInput.addEventListener('input', () => {
            contentCount.textContent = contentInput.value.length;
        });
    }
    
    // Publication
    if (publishBtn) {
        publishBtn.addEventListener('click', publishStory);
    }
    
    // Effacer le formulaire
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            if (titleInput) titleInput.value = '';
            if (contentInput) contentInput.value = '';
            const genreSelect = document.getElementById('storyGenre');
            if (genreSelect) genreSelect.value = '';
            if (titleCount) titleCount.textContent = '0';
            if (contentCount) contentCount.textContent = '0';
            showMessage('Formulaire effacé !', 'success');
        });
    }
}

function publishStory() {
    const title = document.getElementById('storyTitle')?.value.trim();
    const content = document.getElementById('storyContent')?.value.trim();
    const genreSelect = document.getElementById('storyGenre');
    const genre = genreSelect?.value || 'autre';
    
    // Validation
    if (!title) {
        showMessage('Veuillez donner un titre à votre histoire', 'error');
        return;
    }
    
    if (title.length < 3) {
        showMessage('Le titre doit contenir au moins 3 caractères', 'error');
        return;
    }
    
    if (!content) {
        showMessage('Veuillez écrire votre histoire', 'error');
        return;
    }
    
    if (content.length < 20) {
        showMessage('Votre histoire doit contenir au moins 20 caractères', 'error');
        return;
    }
    
    if (!genre) {
        showMessage('Veuillez sélectionner un genre', 'error');
        return;
    }
    
    // Créer la nouvelle histoire
    const newStory = {
        id: nextId++,
        title: title,
        genre: genre,
        content: content,
        author: currentUser ? currentUser.name : 'Anonyme',
        date: new Date().toISOString().split('T')[0],
        likes: 0,
        views: 0
    };
    
    stories.unshift(newStory);
    
    // Réinitialiser le formulaire
    document.getElementById('storyTitle').value = '';
    document.getElementById('storyContent').value = '';
    document.getElementById('storyGenre').value = '';
    document.getElementById('titleCount').textContent = '0';
    document.getElementById('contentCount').textContent = '0';
    
    showMessage('✓ Histoire publiée avec succès !', 'success');
    
    // Mettre à jour l'affichage
    updateStats();
    displayStories();
    
    // Rediriger vers la bibliothèque après 1.5s
    setTimeout(() => {
        document.querySelector('[data-section="bibliotheque"]').click();
    }, 1500);
}

// ==================== BIBLIOTHÈQUE ET FILTRES ====================
function initFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.getAttribute('data-filter');
            displayStories();
        });
    });
}

function displayStories() {
    const container = document.getElementById('booksContainer');
    if (!container) return;
    
    let filteredStories = stories;
    if (currentFilter !== 'all') {
        filteredStories = stories.filter(story => story.genre === currentFilter);
    }
    
    if (filteredStories.length === 0) {
        container.innerHTML = `
            <div class="loading-spinner">
                <i class="fas fa-book-open"></i><br>
                Aucune histoire dans cette catégorie pour le moment.
            </div>
        `;
        return;
    }
    
    container.innerHTML = filteredStories.map(story => `
        <div class="book-card" data-id="${story.id}" data-genre="${story.genre}">
            <div class="book-cover">
                <i class="fas ${getGenreIcon(story.genre)}"></i>
            </div>
            <div class="book-info">
                <h3 class="book-title">${escapeHtml(story.title)}</h3>
                <span class="book-genre">${getGenreName(story.genre)}</span>
                <p class="book-excerpt">${escapeHtml(story.content.substring(0, 100))}...</p>
                <div class="book-meta">
                    <span><i class="fas fa-user"></i> ${escapeHtml(story.author)}</span>
                    <span><i class="fas fa-calendar"></i> ${story.date}</span>
                </div>
                <div class="book-meta">
                    <span><i class="fas fa-heart"></i> ${story.likes}</span>
                    <span><i class="fas fa-eye"></i> ${story.views}</span>
                    <button class="btn-primary-small read-btn" data-id="${story.id}">Lire</button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Ajouter les événements de lecture
    document.querySelectorAll('.read-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.getAttribute('data-id'));
            openStoryModal(id);
        });
    });
}

function getGenreIcon(genre) {
    const icons = {
        'fantasy': 'fa-dragon',
        'science-fiction': 'fa-rocket',
        'romance': 'fa-heart',
        'mystere': 'fa-mask',
        'aventure': 'fa-compass',
        'poesie': 'fa-feather',
        'drame': 'fa-theater-masks',
        'autre': 'fa-book'
    };
    return icons[genre] || 'fa-book';
}

function getGenreName(genre) {
    const names = {
        'fantasy': 'Fantasy',
        'science-fiction': 'Science-Fiction',
        'romance': 'Romance',
        'mystere': 'Mystère',
        'aventure': 'Aventure',
        'poesie': 'Poésie',
        'drame': 'Drame',
        'autre': 'Autre'
    };
    return names[genre] || genre;
}

// ==================== MODAL DE LECTURE ====================
function initModal() {
    const modal = document.getElementById('readingModal');
    const closeBtn = document.querySelector('.modal-close');
    const closeFooterBtn = document.querySelector('.modal-close-btn');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('active');
        });
    }
    
    if (closeFooterBtn) {
        closeFooterBtn.addEventListener('click', () => {
            modal.classList.remove('active');
        });
    }
    
    // Fermer en cliquant en dehors
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
}

function openStoryModal(id) {
    const story = stories.find(s => s.id === id);
    if (!story) return;
    
    // Incrémenter les vues
    story.views++;
    updateStats();
    
    const modal = document.getElementById('readingModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalContent = document.getElementById('modalContent');
    
    modalTitle.textContent = story.title;
    modalContent.innerHTML = `
        <div style="margin-bottom: 1rem">
            <span class="book-genre">${getGenreName(story.genre)}</span>
        </div>
        <div class="story-meta" style="margin-bottom: 1.5rem; color: var(--text-secondary)">
            <span><i class="fas fa-user"></i> ${escapeHtml(story.author)}</span>
            <span style="margin-left: 1rem"><i class="fas fa-calendar"></i> ${story.date}</span>
            <span style="margin-left: 1rem"><i class="fas fa-heart"></i> ${story.likes}</span>
        </div>
        <div class="story-content" style="line-height: 1.8; font-size: 1.05rem; white-space: pre-wrap;">
            ${escapeHtml(story.content)}
        </div>
        <div style="margin-top: 2rem; padding-top: 1rem; border-top: 1px solid var(--border); display: flex; gap: 1rem;">
            <button class="btn-primary" id="likeStoryBtn" data-id="${story.id}">
                <i class="fas fa-heart"></i> J'aime (${story.likes})
            </button>
        </div>
    `;
    
    modal.classList.add('active');
    
    // Ajouter l'événement "J'aime"
    const likeBtn = document.getElementById('likeStoryBtn');
    if (likeBtn) {
        likeBtn.addEventListener('click', () => {
            story.likes++;
            updateStats();
            openStoryModal(id); // Rafraîchir le modal
            showMessage('Vous avez aimé cette histoire !', 'success');
        });
    }
}

// ==================== PROFIL ====================
function initProfile() {
    const loginBtn = document.getElementById('profileLoginBtn');
    const navLoginBtn = document.getElementById('loginBtn');
    
    if (loginBtn) {
        loginBtn.addEventListener('click', showLoginModal);
    }
    
    if (navLoginBtn) {
        navLoginBtn.addEventListener('click', showLoginModal);
    }
}

function showLoginModal() {
    const userStoriesCount = document.getElementById('userStoriesCount');
    const userLikesCount = document.getElementById('userLikesCount');
    const userViewsCount = document.getElementById('userViewsCount');
    const profileInfo = document.getElementById('profileInfo');
    
    if (currentUser) {
        // Déconnexion
        currentUser = null;
        profileInfo.innerHTML = `
            <h3>Invité</h3>
            <p>Connectez-vous pour accéder à votre espace personnel</p>
            <button class="btn-primary" id="profileLoginBtn">
                <i class="fas fa-sign-in-alt"></i> Se connecter
            </button>
        `;
        if (userStoriesCount) userStoriesCount.textContent = '0';
        if (userLikesCount) userLikesCount.textContent = '0';
        if (userViewsCount) userViewsCount.textContent = '0';
        
        // Réinitialiser le bouton
        document.getElementById('loginBtn').innerHTML = '<i class="fas fa-user"></i> Connexion';
        document.getElementById('profileLoginBtn')?.addEventListener('click', showLoginModal);
        showMessage('Déconnecté', 'success');
    } else {
        // Connexion simplifiée (démo)
        const name = prompt('Entrez votre pseudo :');
        if (name && name.trim()) {
            currentUser = {
                name: name.trim(),
                email: `${name.trim().toLowerCase()}@exemple.com`
            };
            loadUserData();
            showMessage(`Bienvenue ${currentUser.name} !`, 'success');
            
            // Mettre à jour le bouton
            document.getElementById('loginBtn').innerHTML = `<i class="fas fa-user"></i> ${currentUser.name}`;
        }
    }
}

function loadUserData() {
    const userStoriesCount = document.getElementById('userStoriesCount');
    const userLikesCount = document.getElementById('userLikesCount');
    const userViewsCount = document.getElementById('userViewsCount');
    const profileInfo = document.getElementById('profileInfo');
    
    if (currentUser) {
        const userStories = stories.filter(s => s.author === currentUser.name);
        const totalLikes = userStories.reduce((sum, s) => sum + s.likes, 0);
        const totalViews = userStories.reduce((sum, s) => sum + s.views, 0);
        
        if (userStoriesCount) userStoriesCount.textContent = userStories.length;
        if (userLikesCount) userLikesCount.textContent = totalLikes;
        if (userViewsCount) userViewsCount.textContent = totalViews;
        
        profileInfo.innerHTML = `
            <h3>${escapeHtml(currentUser.name)}</h3>
            <p>${escapeHtml(currentUser.email)}</p>
            <button class="btn-secondary" id="profileLoginBtn">
                <i class="fas fa-sign-out-alt"></i> Se déconnecter
            </button>
        `;
        document.getElementById('profileLoginBtn')?.addEventListener('click', showLoginModal);
        
        // Mettre à jour les stories avec le bon auteur
        displayStories();
    }
}

// ==================== STATISTIQUES ====================
function updateStats() {
    const totalStories = stories.length;
    const totalLikes = stories.reduce((sum, s) => sum + s.likes, 0);
    const totalViews = stories.reduce((sum, s) => sum + s.views, 0);
    const uniqueAuthors = [...new Set(stories.map(s => s.author))].length;
    
    // Mettre à jour les compteurs dans le hero
    const storyCountEl = document.querySelector('.hero-stats .stat:first-child .stat-number');
    const readersCountEl = document.querySelector('.hero-stats .stat:nth-child(2) .stat-number');
    const authorsCountEl = document.querySelector('.hero-stats .stat:nth-child(3) .stat-number');
    
    if (storyCountEl) {
        animateNumber(storyCountEl, parseInt(storyCountEl.textContent) || 0, totalStories);
    }
    if (readersCountEl) {
        animateNumber(readersCountEl, parseInt(readersCountEl.textContent) || 0, totalViews);
    }
    if (authorsCountEl) {
        animateNumber(authorsCountEl, parseInt(authorsCountEl.textContent) || 0, uniqueAuthors);
    }
}

function animateNumbers() {
    const statNumbers = document.querySelectorAll('.stat-number[data-target]');
    statNumbers.forEach(el => {
        const target = parseInt(el.getAttribute('data-target'));
        animateNumber(el, 0, target);
    });
}

function animateNumber(element, start, end) {
    let current = start;
    const increment = Math.ceil((end - start) / 50);
    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            element.textContent = end;
            clearInterval(timer);
        } else {
            element.textContent = current;
        }
    }, 20);
}

// ==================== UTILITAIRES ====================
function showMessage(message, type) {
    const messageDiv = document.getElementById('publishMessage');
    if (!messageDiv) return;
    
    messageDiv.textContent = message;
    messageDiv.className = `message-toast ${type}`;
    
    setTimeout(() => {
        messageDiv.textContent = '';
        messageDiv.className = 'message-toast';
    }, 3000);
}

function escapeHtml(str) {
    if (!str) return '';
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}