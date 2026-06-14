
const startBtn = document.getElementById("startBtn");
const flash = document.getElementById("flash");
const startScreen = document.getElementById("startScreen");
const finalScreen = document.getElementById("finalScreen");
const typedText = document.getElementById("typedText");
const whoosh = document.getElementById("whoosh");
const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

const text = `Nas trilhas da vida, cada um segue seu caminho, 

mas alguns laços nunca se perdem. Como os ursos que caminham 
guiados pelo coração, carregamos para sempre aqueles 
que fazem parte da nossa jornada.

Você é parte das minhas melhores lembranças e da minha história.
Mesmo que a vida nos leve por caminhos diferentes, 
o amor de irmão permanece forte, 
atravessa o tempo e nunca desaparece.

Porque alguns laços são eternos. 🐻🌲❤️`;

let typingStarted = false;

function typeWriter(){
    if(typingStarted) return;
    typingStarted = true;

    let i = 0;

    function write(){
        if(i < text.length){
            typedText.innerHTML += text.charAt(i);
            i++;
            setTimeout(write,80);
        }
    }

    write();
}

function showFinal(){
    finalScreen.classList.add("showFinal");
    music.currentTime = 0;
    music.play().catch(()=>{});
    typeWriter();
}

startBtn.addEventListener("click",()=>{
    whoosh.play().catch(()=>{});

    flash.classList.add("flashAnimation");

    setTimeout(()=>{
        startScreen.style.display = "none";

        // CORREÇÃO:
        // a animação termina com a tela branca cobrindo tudo.
        flash.style.display = "none";

        showFinal();
    },1000);
});

musicBtn.addEventListener("click",()=>{
    if(music.paused){
        music.play();
        musicBtn.innerHTML = "⏸";
    }else{
        music.pause();
        musicBtn.innerHTML = "▶";
    }
});
