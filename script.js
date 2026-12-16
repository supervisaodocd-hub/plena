const typewriterEl = document.getElementById('typewriter');
const frases = ["Excelência Comercial", "Ambiente Impecável", "Equipe Especializada", "Tecnologia em Limpeza"];
let fIdx = 0, cIdx = 0, del = false;
function digitar() {
    if (!typewriterEl) return;
    const atual = frases[fIdx];
    typewriterEl.textContent = atual.substring(0, del ? --cIdx : ++cIdx);
    if (!del && cIdx === atual.length) { del = true; setTimeout(digitar, 2000); return; }
    if (del && cIdx === 0) { del = false; fIdx = (fIdx + 1) % frases.length; }
    setTimeout(digitar, del ? 45 : 85);
}
digitar();

const slider = document.getElementById('tamanho'), output = document.getElementById('tamanhoVal');
if (slider && output) slider.oninput = () => output.textContent = slider.value;

const quoteForm = document.getElementById('quoteForm');
if (quoteForm) {
    quoteForm.addEventListener('submit', e => {
        e.preventDefault();
        const amb = document.getElementById('ambiente').value;
        const tam = document.getElementById('tamanho').value;
        const freq = document.getElementById('frequencia').value;
        const msg = `Olá *Leticia Louteiro*! Vim pelo site da *Plena Limpeza Comercial* e gostaria de um orçamento:\n\n*Ambiente:* ${amb}\n*Tamanho:* Aprox. ${tam} m²\n*Frequência:* ${freq}`;
        window.open("https://wa.me" + encodeURIComponent(msg), "_blank", "noopener,noreferrer");
    });
}

function reveal() {
    document.querySelectorAll('.reveal').forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 60) el.classList.add('active');
    });
}
window.addEventListener('scroll', reveal);
reveal();

document.querySelectorAll('.counter').forEach(c => {
    const upd = () => {
        const target = +c.getAttribute('data-target'), count = +c.innerText, inc = target / 50;
        if (count < target) { c.innerText = Math.ceil(count + inc); setTimeout(upd, 30); }
        else c.innerText = target;
    };
    upd();
});
