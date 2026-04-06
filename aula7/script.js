const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Caracteres japoneses e números
const characters = 'あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん0123456789';
const charArray = characters.split('');

const fontSize = 20;
const columns = Math.floor(canvas.width / fontSize);
let drops = [];

// Inicializar as colunas
for (let i = 0; i < columns; i++) {
    drops[i] = Math.random() * canvas.height;
}

function draw() {
    // Fade effect - cria o rastro
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw characters
    ctx.font = `${fontSize}px monospace`;
    ctx.textAlign = 'center';

    for (let i = 0; i < columns; i++) {
        // Escolha um caractere aleatório
        const char = charArray[Math.floor(Math.random() * charArray.length)];
        
        // Variação de brilho para efeito de cauda
        const brightness = Math.random() * 100;
        if (brightness > 70) {
            ctx.fillStyle = 'rgb(0, 255, 149)'; // Verde brilhante
        } else if (brightness > 40) {
            ctx.fillStyle = 'rgba(0, 200, 0, 0.8)'; // Verde médio
        } else if (brightness > 10) {
            ctx.fillStyle = 'rgba(111, 159, 221, 0.4)'; // Verde escuro
        } else {
            ctx.fillStyle = 'rgba(0, 100, 0, 0.2)'; // Muito escuro
        }

        // Desenha o caractere
        ctx.fillText(char, i * fontSize + fontSize / 2, drops[i]);

        // Adiciona variação aleatória no movimento
        drops[i] += fontSize * (1 + Math.random() * 0.2);

        // Reset se sair da tela
        if (drops[i] > canvas.height) {
            drops[i] = -fontSize;
        }
    }
}

function animate() {
    draw();
    requestAnimationFrame(animate);
}

// Redimensionar canvas quando a janela muda de tamanho
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

animate();