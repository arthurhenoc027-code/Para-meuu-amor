// ====== ESTRELAS ======
function createStars() {
    const container = document.getElementById('stars');
    for (let i = 0; i < 80; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.width = star.style.height = (Math.random() * 3 + 1) + 'px';
        star.style.animationDelay = Math.random() * 2 + 's';
        container.appendChild(star);
    }
}
createStars();

// ====== CORAÇÕES FLUTUANTES ======
function spawnHeart() {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.innerHTML = ['❤️','💖','💗','💓','💕','💞','💘'][Math.floor(Math.random()*7)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (Math.random() * 15 + 12) + 'px';
    heart.style.animationDuration = (Math.random() * 4 + 4) + 's';
    document.getElementById('galaxy-love-app').appendChild(heart);
    setTimeout(() => heart.remove(), 8000);
}
setInterval(spawnHeart, 2000);

// ====== NAVEGAÇÃO ======
function showSection(id) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    event.target.classList.add('active');
}

// ====== CARTAS DE AMOR ======
const letters = [
    `Minha princesa,<br><br>Se eu pudesse, escreveria seu nome em todas as estrelas do céu para que o universo inteiro soubesse o quanto você é especial. Cada dia ao seu lado é uma nova página de uma história que eu nunca quero que termine. Você é a luz que ilumina todos os meus dias e a razão do meu sorriso mais sincero.`,
    `Meu amor,<br><br>Em um mundo cheio de bilhões de pessoas, meu coração escolheu você. E essa é a melhor escolha que já fiz. Você é meu porto seguro, minha aventura favorita e o sonho que eu nunca quero acordar. Te amo mais do que as palavras podem expressar.`,
    `Para a dona do meu coração,<br><br>Cada batida do meu coração sussurra seu nome. Cada estrela no céu me lembra do brilho dos seus olhos. Você transformou minha vida em um conto de fadas, e eu sou eternamente grato por ter você como minha princesa.`,
    `Minha estrela,<br><br>Se o amor fosse uma galáxia, você seria o sol em torno do qual todos os meus planetas giram. Sua presença aquece minha alma e sua ausência deixa um vazio que só você pode preencher. Você é meu tudo, hoje e sempre.`,
    `Meu eterno amor,<br><br>Prometo te amar nos dias de sol e nos dias de chuva, nos momentos de alegria e nos de tristeza. Prometo ser seu abrigo, seu apoio e seu maior fã. Porque com você, tudo faz sentido. Você é minha casa.`,
];
let currentLetter = 0;
function nextLetter() {
    currentLetter = (currentLetter + 1) % letters.length;
    const p = document.getElementById('letter-text');
    p.style.opacity = 0;
    setTimeout(() => {
        p.innerHTML = letters[currentLetter];
        p.style.opacity = 1;
    }, 300);
}

// ====== FRASES ======
const quotes = [
    { text: "Meu amor por você não tem limite, é infinito.", author: "Para minha princesa" },
    { text: "Eu passaria todos os dias e noites apreciando a beleza dos seus olhos💕💕 .", author: "Eternamente seu" },
    { text: "Você é a poesia que meu coração sempre quis escrever.", author: "Com amor" },
    { text: "Se amar você é um sonho, que eu nunca acorde.", author: "Seu amor" },
    { text: "Cada segundo ao seu lado é um tesouro que guardo no coração.", author: "Para sempre" },
    { text: "Você é a estrela mais brilhante no céu da minha vida.", author: "Admirador eterno" },
    { text: "Meu amor por você é maior que o universo e mais profundo que o oceano.", author: "Apaixonado" },
    { text: "Não existe distância que meu amor por você não consiga atravessar.", author: "Seu amor" },
    { text: "Você é o melhor capítulo da minha história.", author: "Escritor de amor" },
    { text: "Com você, até o silêncio é bonito.", author: "Para minha princesa" },
    { text: "Seu sorriso é a minha estrela do norte — me guia sempre de volta pra casa.", author: "Navegante do amor" },
    { text: "Eu te amo mais do que ontem e menos do que amanhã.", author: "Cada dia mais" },
];
const quotesGrid = document.getElementById('quotes-grid');
quotes.forEach((q, i) => {
    const card = document.createElement('div');
    card.className = 'quote-card';
    card.innerHTML = `
        <span class="quote-heart">💕</span>
        <p class="quote-text">"${q.text}"</p>
        <p class="quote-author">— ${q.author}</p>
    `;
    card.onclick = () => showModal('💬 Frase de Amor', q.text + '\n\n— ' + q.author);
    quotesGrid.appendChild(card);
});

// ====== MÚSICA ======
const songs = [
    { title: "Perfect", artist: "Ed Sheeran", lyrics: "Darling, you look perfect tonight..." },
    { title: "All of Me", artist: "John Legend", lyrics: "Give your all to me, I'll give my all to you..." },
    { title: "A Thousand Years", artist: "Christina Perri", lyrics: "I have loved you for a thousand years..." },
    { title: "Can't Help Falling in Love", artist: "Elvis Presley", lyrics: "Take my hand, take my whole life too..." },
    { title: "Just the Way You Are", artist: "Bruno Mars", lyrics: "When I see your face, there's not a thing that I would change..." },
];
let currentSong = 0;
let isPlaying = false;
function togglePlay() {
    isPlaying = !isPlaying;
    document.getElementById('play-btn').innerHTML = isPlaying ? '⏸' : '▶';
    document.getElementById('disc').classList.toggle('paused', !isPlaying);
}
function nextSong() {
    currentSong = (currentSong + 1) % songs.length;
    updateSong();
}
function prevSong() {
    currentSong = (currentSong - 1 + songs.length) % songs.length;
    updateSong();
}
function updateSong() {
    const s = songs[currentSong];
    document.getElementById('music-title').innerText = s.title;
    document.getElementById('music-artist').innerText = s.artist;
    const lyrics = document.getElementById('music-lyrics');
    lyrics.style.opacity = 0;
    setTimeout(() => { lyrics.innerText = '"' + s.lyrics + '"'; lyrics.style.opacity = 1; }, 300);
}

// ====== GALERIA ======
const galleryItems = [
    {
        image: "img/foto1.jpg",
        caption: "Jogando robrox kkkk"
    },
    {
        image: "img/foto2.jpg",
        caption: "<3"
    },
    {
        image: "img/foto3.jpg",
        caption: "Coraline"
    },
    {
        image: "img/foto4.jpg",
        caption: "Eu e você ❤️ (Espero que essa foto vire realidade ❤️)"
    }
];
const galleryGrid = document.getElementById('gallery-grid');
galleryItems.forEach(item => {
    const div = document.createElement('div');
    div.className = 'gallery-item';
   div.innerHTML = `
    <img src="${item.image}" alt="${item.caption}">
    <div class="gallery-caption">${item.caption}</div>
`;
    div.onclick = () => showModal('📸 Memória', item.caption + '\n\nCada momento com você é um tesouro! 💖');
    galleryGrid.appendChild(div);
});

// ====== CONTADOR ======
let loveDate = new Date('2024-01-01');
function updateTimer() {
    const input = document.getElementById('love-date').value;
    if (input) loveDate = new Date(input);
}
function tickTimer() {
    const now = new Date();
    const diff = now - loveDate;
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);
    document.getElementById('days').innerText = d;
    document.getElementById('hours').innerText = h;
    document.getElementById('minutes').innerText = m;
    document.getElementById('seconds').innerText = s;
}
setInterval(tickTimer, 1000);
tickTimer();

// ====== BATIMENTOS ======
function tickHeartbeat() {
    document.getElementById('heartbeat').innerText = Math.floor(Math.random() * 20 + 80);
}
setInterval(tickHeartbeat, 2000);
tickHeartbeat();

// ====== MODAL ======
function showModal(title, body) {
    document.getElementById('modal-title').innerText = title;
    document.getElementById('modal-body').innerText = body;
    document.getElementById('modal').classList.add('active');
}
function closeModal(e) {
    if (e.target.id === 'modal') document.getElementById('modal').classList.remove('active');
}
function closeModalDirect() {
    document.getElementById('modal').classList.remove('active');
}