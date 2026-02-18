const audio = document.getElementById("audio");
const playBtn = document.getElementById("playBtn");
const lyricsInner = document.getElementById("lyricsInner");

const lyrics = [
  { time: 14, text: "Hoje foi bom te encontrar" },
  { time: 27, text: "Agora tá tudo bem" },
  { time: 29, text: "Falei que a gente ia voltar a respirar" },
  { time: 31, text: "E a vida vem" },
  { time: 33, text: "Voltar a se olhar sem se odiar" },
  { time: 35, text: "E querer o bem" },
  { time: 36, text: "Estar no mesmo lugar sem mal estar" },
  { time: 38, text: "Sumir as nuvens" },
  { time: 40, text: "E o céu abriu novamente" },
  { time: 42, text: "Me desculpa qualquer coisa" },
  { time: 43, text: "Sei que há tempo já superamos" },
  { time: 45, text: "Mas nós falamos tanta coisa" },
  { time: 47, text: "Que não devia sair da boca" },
  { time: 48, text: "Tipo, hoje parece coisa boba" },
  { time: 50, text: "Vê que a gente era criança" },
  { time: 52, text: "E brigava por coisa pouca" },
  { time: 54, text: "A história podia ser outra" },
  { time: 56, text: "É claro que eu senti saudades" },
  { time: 57, text: "É claro que eu senti sua falta" },
  { time: 59, text: "É claro que é bom te ver" },
  { time: 60, text: "Depois de tanto tempo" },
  { time: 61, text: "Hoje eu podemos sorrir" },
  { time: 63, text: "Eu ficava olhando a paisagem" },
  { time: 64, text: "Pra ver se você chegava" },
  { time: 66, text: "E vi, que você não voltava" },
  { time: 68, text: "Então, dei meu jeito de ir, viver" },
  { time: 70, text: "Mas foi bom te encontrar de novo" },
  { time: 74, text: "Eu sempre rezei por você" },
  { time: 78, text: "Mesmo sem te olhar no olho" },
  { time: 81, text: "Por você eu sempre vou torcer" },
  { time: 84, text: "Hoje foi bom te encontrar" },
  { time: 86, text: "Foi Bom conversar" },
  { time: 88, text: "Saber que tá tudo bem" },
  { time: 92, text: "Estamos bem" },
  { time: 110, text: "E você diz que enlouqueceu um pouco" },
  { time: 113, text: "Não se culpe tanto" },
  { time: 115, text: "Olha o mundo que estamos" },
  { time: 116, text: "Tudo vira em instantes" },
  { time: 118, text: "Amigos viram creontes, os certos viram errantes" },
  { time: 122, text: "Amores viram a cara" },
  { time: 124, text: "Histórias viram a página" },
  { time: 126, text: "Eu não sei se voltaria no tempo" },
  { time: 128, text: "A vida sabe as notas da música que vai tocar" },
  { time: 132, text: "E se a gente cantou fora do tempo" },
  { time: 135, text: "A nossa não era única pra gente escutar" },
  { time: 139, text: "Porque algo em mim queira tentar" },
  { time: 141, text: "Algo em mim queria fugir" },
  { time: 143, text: "Algo em mim queria ficar" },
  { time: 145, text: "Algo em mim queria sumir" },
  { time: 147, text: "Vou tentar ignorar" },
  { time: 149, text: "Amei demais pra fingir" },
  { time: 150, text: "Longe demais pra voltar" },
  { time: 152, text: "Alto demais pra cair" },
  { time: 153, text: "Fácil é recomeçar" },
  { time: 155, text: "Difícil aceitar o fim" },
  { time: 157, text: "Esperei chuva acabar" },
  { time: 159, text: "Tempo abriu, agradecer" },
  { time: 161, text: "Vida segue sem parar" },
  { time: 163, text: "Veja a gente conseguiu" },
  { time: 164, text: "Foi ruim não vou negar" },
  { time: 166, text: "Mas tô até bem sozinho" },
  { time: 169, text: "Mas foi bom te encontrar de novo" },
  { time: 173, text: "Eu sempre rezei por você" },
  { time: 176, text: "Mesmo sem te olhar no olho" },
  { time: 179, text: "Por você eu sempre vou torcer" },
  { time: 182, text: "Hoje foi bom te encontrar" },
  { time: 184, text: "Bom conversar" },
  { time: 186, text: "Saber que tá tudo bem" },
  { time: 188, text: "estamos bem" }
];
lyrics.forEach(line => {
  const p = document.createElement("p");
  p.classList.add("line");
  p.innerText = line.text;
  lyricsInner.appendChild(p);
});

playBtn.addEventListener("click", () => {
  audio.play();
  document.body.classList.add("playing");
  playBtn.classList.add("hide");
});

audio.addEventListener("timeupdate", () => {
  const currentTime = audio.currentTime;
  let activeIndex = 0;

  // Descobre linha ativa
  lyrics.forEach((line, index) => {
    if (currentTime >= line.time) activeIndex = index;
  });

  const maxVisible = 5; 
  const lineHeight = 28;

  // Atualiza classes
  [...lyricsInner.children].forEach((el, index) => {
    el.classList.toggle("active", index === activeIndex);
    el.classList.toggle("visible", index <= activeIndex && index > activeIndex - maxVisible);
  });

  let offset = Math.max(0, activeIndex - Math.floor(maxVisible / 2));
  const maxOffset = lyrics.length - maxVisible;
  offset = Math.min(offset, maxOffset);

  lyricsInner.style.transform = `translateY(${-offset * lineHeight}px)`;
});