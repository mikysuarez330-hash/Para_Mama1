// 🔐 LOGIN CON PISTAS
let pistas=[
 "💭 Es algo muy nuestro...",
 "👶 Tiene que ver conmigo...",
 "📅 Un día importante...",
 "💖 Tú lo recuerdas...",
 "✨ Es mi cumpleaños"
];
let intento=0;

function verificar(){
let valor=pass.value;
let error=document.getElementById("error");
let pista=document.getElementById("pista");

if(valor==="1121"){
explosionCorazones();
mostrarFoto();
desbloqueoMagico();

escribir();
cuenta();

// 🔥inicio autoatico del chat 
setTimeout(()=>{
    iniciar();
},1000);
}else{
error.innerHTML="❌ Incorrecto";
if(intento<pistas.length){
pista.innerHTML=pistas[intento];
intento++;
}
}
}

// 💬 CHAT
let mensajes=[
{t:"Hola mamá 💖",c:"mio"},
{t:"Quiero decirte algo importante...",c:"mio"},
{t:"Hola!¿Qué pasó hijo? 😊",c:"mama"},
{t:"Gracias por darme la vida,",c:"mio"},
{t:"por permitirme conocer a la mejor mama del 🌍",c:"mio"},
{t:"Te amo ❤️",c:"mio"},

// 🔥 NUEVOS MENSAJES
{t:"Siempre estás para mí",c:"mio"},
{t:"Eres sin duda alguna lo mejor que tengo",c:"mio"},
{t:"Y lo sabes 😘",c:"mama"},
{t:"Gracias por ser como eres",c:"mio"},
{t:"Eres increíble, mamá",c:"mio"},
{t:"No solo hoy, sino siempre, te mereces lo mejor",c:"mio"},
{t:"Eres mi inspiración diaria",c:"mio"},
{ t:"Te admiro por tu fuerza y amor incondicional",c:"mio"},
{t:"Gracias por enseñarme el verdadero significado del amor",c:"mio"},
{t:"Eres mi héroe, mamá",c:"mio"},
{t:"Te amo más de lo que las palabras pueden expresar",c:"mio"},
];

// 🎵 Musica (solucion para autoplay)
function musicaPlay() {
    const musica = document.getElementById("musica");

    // intenta reproducir cuando entra
    musica.play().catch(() => {});

    // si falla, se activa con el primer clic
    document.addEventListener("click", () => {
        musica.play();
    }, { once: true });
}

function activarTodo() {
    vibrar();

    const musica = document.getElementById("musica");
    musica.play();
}

async function iniciar(){

let chatBox = document.getElementById("chat");

for(let i=0;i<mensajes.length;i++){

    // ⏳ Mostrar "escribiendo..." solo si es mamá
if(mensajes[i].c === "mama"){
    let estado = document.getElementById("estado");
    estado.innerHTML = "✍️ escribiendo...";

    let typing = document.createElement("div");
    typing.className = "escribiendo";
    typing.innerHTML = "<span></span><span></span><span></span>";

    chatBox.appendChild(typing);
    chatBox.scrollTop = chatBox.scrollHeight;

    let tiempo = 1000 + (mensajes[i].t.length * 40);
await new Promise(r => setTimeout(r, tiempo));

    typing.remove();

    estado.innerHTML = "🟢 en línea";
}   
    // 💬 Mensaje real
let d = document.createElement("div");
d.className = "msg " + mensajes[i].c;

let hora = new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'});
d.innerHTML = mensajes[i].t + `<small>${hora}</small>`;

// ✔✔ SOLO PARA TUS MENSAJES
if(mensajes[i].c === "mio"){
    d.innerHTML = mensajes[i].t + `<small>${hora} ✔✔</small>`;
}else{
    d.innerHTML = mensajes[i].t + `<small>${hora}</small>`;
}

    chatBox.appendChild(d);
    chatBox.scrollTop = chatBox.scrollHeight;

    // ⏱️ pausa natural
    await new Promise(r => setTimeout(r, 2500));
}

// 🎉 final
cierreFinal();
}

// 💖 TEXTO
let textoMsg="Eres lo mejor que me ha pasado 💕";
let j=0;
function escribir(){
if(j<textoMsg.length){
texto.innerHTML+=textoMsg[j];
j++;
setTimeout(escribir,50);
}
}

// 🎉 FINAL
function finalizar(){
    let final = document.createElement("div");
    final.innerHTML = `
    <div style="
        position:fixed;
        top:0;
        left:0;
        width:100%;
        height:100%;
        background:black;
        display:flex;
        justify-content:center;
        align-items:center;
        text-align:center;
        padding:20px;
        font-size:22px;
        z-index:999;
    ">
    💖 Mamá, gracias por todo lo que haces por mí…<br><br>
    Eres mi fuerza, mi guía y mi mayor bendición ✨<br><br>
    Te amo hoy y siempre ❤️ Feliz dia de las madres 💕
    </div>
    `;
    document.body.appendChild(final);
}

// ❤️ CORAZONES
function corazones(){
setInterval(()=>{
let c=document.createElement("div");
c.className="corazon";
c.innerHTML="❤️";
c.style.left=Math.random()*100+"vw";
document.body.appendChild(c);
setTimeout(()=>c.remove(),5000);
},300);
}

// 🌠 FUGAZ
setInterval(()=>{
let f=document.createElement("div");
f.className="fugaz";
f.style.top=Math.random()*50+"vh";
f.style.left=Math.random()*50+"vw";
document.body.appendChild(f);
setTimeout(()=>f.remove(),1000);
},2000);

// 📳 VIBRAR
function vibrar(){
if(navigator.vibrate) navigator.vibrate(200);
}

// 🎁 CONTADOR
function cuenta(){
let t=10;
let int=setInterval(()=>{
contador.innerHTML="Sorpresa en: "+t;
t--;
if(t<0){clearInterval(int);}
},1000);
}

// ✨ DESBLOQUEO
function desbloqueoMagico(){
let b=bloqueo;
b.style.transition="1s";
b.style.transform="scale(1.5)";
b.style.opacity="0";
setTimeout(()=>{
b.style.display="none";
contenido.style.display="block";
lanzarCorazonesPro();
},800);
}

// 💖 CORAZONES PRO
function lanzarCorazonesPro(){
for(let i=0;i<20;i++){
setTimeout(()=>{
let c=document.createElement("div");
c.className="corazon";
c.innerHTML="💖";
c.style.left=Math.random()*100+"vw";
document.body.appendChild(c);
setTimeout(()=>c.remove(),4000);
},i*100);
}
}

// 💥 EXPLOSIÓN
function explosionCorazones(){
for(let i=0;i<40;i++){
let c=document.createElement("div");
c.innerHTML="💖";
c.className="corazonBoom";
c.style.left="50%";
c.style.top="50%";

let x=(Math.random()-0.5)*600;
let y=(Math.random()-0.5)*600;

c.style.setProperty('--x',x+"px");
c.style.setProperty('--y',y+"px");

document.body.appendChild(c);
setTimeout(()=>c.remove(),1500);
}
}

// 📸 FOTO
function mostrarFoto(){
let foto=document.querySelector(".foto");
foto.style.opacity="0";
setTimeout(()=>foto.style.opacity="0.18",300);
}

function crearEstrellas(){
    let fondo = document.getElementById("estrellasFondo");

    for(let i=0; i<150; i++){
        let star = document.createElement("div");
        star.className = "star";

        // tamaño aleatorio
        let size = Math.random()*3;
        star.style.width = size+"px";
        star.style.height = size+"px";

        // posición
        star.style.left = Math.random()*100+"vw";
        star.style.top = Math.random()*100+"vh";

        // profundidad
        let capa = Math.random();
        if(capa < 0.3){
            star.classList.add("capa1");
            star.style.animationDuration = (20 + Math.random()*10)+"s";
        } else if(capa < 0.7){
            star.classList.add("capa2");
            star.style.animationDuration = (10 + Math.random()*5)+"s";
        } else {
            star.classList.add("capa3");
            star.style.animationDuration = (5 + Math.random()*3)+"s";
        }

        fondo.appendChild(star);
    }
}

function estrellasFugacesPro(){
    setInterval(()=>{
        let f = document.createElement("div");
        f.className = "fugazReal";

        f.style.top = Math.random()*50+"vh";
        f.style.left = Math.random()*50+"vw";

        document.getElementById("estrellasFondo").appendChild(f);

        setTimeout(()=>f.remove(),1000);
    }, 2000);
}

function cierreFinal(){

    // ⏳ pausa antes del cierre
    setTimeout(()=>{

        // 🌌 CAPA OSCURA
        let capa = document.createElement("div");
        capa.style.position = "fixed";
        capa.style.top = "0";
        capa.style.left = "0";
        capa.style.width = "100%";
        capa.style.height = "100%";
        capa.style.background = "rgba(0,0,0,0.95)";
        capa.style.display = "flex";
        capa.style.justifyContent = "center";
        capa.style.alignItems = "center";
        capa.style.textAlign = "center";
        capa.style.padding = "20px";
        capa.style.fontSize = "24px";
        capa.style.opacity = "0";
        capa.style.transition = "2s";
        capa.style.zIndex = "999";

        capa.innerHTML = `
        💖 Mamá…<br><br>
        Gracias por darme la vida,<br>
        por cuidarme, por amarme…<br><br>
        Eres mi todo ✨<br><br>
        💕 Feliz Día Mamá 💕
        `;

        document.body.appendChild(capa);

        // ✨ aparece suave
        setTimeout(()=>{
            capa.style.opacity = "1";
        },100);

        // 📸 FOTO SE ACLARA
        let foto = document.querySelector(".foto");
        if(foto){
            foto.style.opacity = "0.4";
            foto.style.filter = "blur(0px)";
        }

        // 🎤 VOZ
        let voz = document.getElementById("vozFinal");
        if(voz){
            voz.play().catch(()=>{});
        }

        // 💖 LLUVIA DE CORAZONES
        corazones();

    },2000);
}

crearEstrellas();
estrellasFugacesPro();

// 💌 CARTAS
document.body.addEventListener("click",e=>{
let c=document.createElement("div");
c.className="carta";
c.innerHTML="💌 Te amo mamá";
c.style.left=e.clientX+"px";
c.style.top=e.clientY+"px";
document.body.appendChild(c);
setTimeout(()=>c.remove(),2000);
});