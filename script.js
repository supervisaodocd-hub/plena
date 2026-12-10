const slider = document.getElementById('tamanho');
const output = document.getElementById('tamanhoVal');
slider.oninput = function() {
    output.innerHTML = this.value;
};

document.getElementById('quoteForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const ambiente = document.getElementById('ambiente').value;
    const tamanho = document.getElementById('tamanho').value;
    const frequencia = document.getElementById('frequencia').value;
    
    const mensagem = `Olá *Leticia Louteiro*! Vim pelo site da *Plena Limpeza Comercial* e gostaria de um orçamento:\n\n` +
                     `*Ambiente:* ${ambiente}\n` +
                     `*Tamanho:* Aprox. ${tamanho} m²\n` +
                     `*Frequência:* ${frequencia}`;
                     
    const base = "https://wa.me";
    const numero = "/5567992416955";
    const url = base + numero + "?text=" + encodeURIComponent(mensagem);
    window.open(url, "_blank", "noopener,noreferrer");
});

function reveal() {
    const reveals = document.querySelectorAll('.reveal');
    for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const elementTop = reveals[i].getBoundingClientRect().top;
        if (elementTop < windowHeight - 80) {
            reveals[i].classList.add('active');
        }
    }
}
window.addEventListener('scroll', reveal);
reveal();

const counters = document.querySelectorAll('.counter');
counters.forEach(counter => {
    const updateCount = () => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;
        const inc = target / 50;
        if (count < target) {
            counter.innerText = Math.ceil(count + inc);
            setTimeout(updateCount, 30);
        } else {
            counter.innerText = target;
        }
    };
    updateCount();
});
