"use client";

import { useEffect, useRef, useState } from "react";

const lights = [0, 1, 2, 3, 4];

const wishes = [
  { icon: "↗", title: "Viajar muito", text: "Sair de casa, descobrir lugares e colecionar histórias." },
  { icon: "◉", title: "Corridas ao vivo", text: "Sentir o ronco dos motores e ver o Hamilton acelerar." },
  { icon: "♪", title: "Novas trilhas", text: "Sonic, Final Fantasy XIV, Persona 3 — e tudo que ainda vai entrar na playlist." },
  { icon: "✦", title: "Coisas pequenas", text: "Encontrar alegria no cotidiano e se permitir descobrir o novo." },
  { icon: "⌂", title: "Um lugar seu", text: "Onde quer que seja. Inclusive, se quiser, dentro da mesma casinha." },
  { icon: "∞", title: "Gente que ilumina", text: "Pessoas novas que façam os seus dias brilharem." },
];

export default function Home() {
  const [started, setStarted] = useState(false);
  const [lightsOn, setLightsOn] = useState(0);
  const [musicOn, setMusicOn] = useState(false);
  const timerRef = useRef<number | null>(null);
  const audioRef = useRef<AudioContext | null>(null);
  const musicTimerRef = useRef<number | null>(null);

  useEffect(() => {
    document.body.classList.toggle("started", started);
    if (started) {
      window.requestAnimationFrame(() => {
        document.querySelector("#temporada")?.scrollIntoView({ behavior: "smooth" });
      });
    }
    return () => document.body.classList.remove("started");
  }, [started]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      if (musicTimerRef.current) window.clearInterval(musicTimerRef.current);
      audioRef.current?.close();
    };
  }, []);

  function launch() {
    if (started) {
      document.querySelector("#carta")?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    let current = 0;
    timerRef.current = window.setInterval(() => {
      current += 1;
      setLightsOn(current);
      if (current === lights.length) {
        if (timerRef.current) window.clearInterval(timerRef.current);
        window.setTimeout(() => {
          setStarted(true);
        }, 650);
      }
    }, 380);
  }

  function playNote(context: AudioContext, frequency: number, when: number) {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "square";
    oscillator.frequency.setValueAtTime(frequency, when);
    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.exponentialRampToValueAtTime(0.045, when + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + 0.18);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(when);
    oscillator.stop(when + 0.2);
  }

  function toggleMusic() {
    if (musicOn) {
      if (musicTimerRef.current) window.clearInterval(musicTimerRef.current);
      musicTimerRef.current = null;
      audioRef.current?.close();
      audioRef.current = null;
      setMusicOn(false);
      return;
    }

    const AudioContextClass = window.AudioContext;
    const context = new AudioContextClass();
    audioRef.current = context;
    const melody = [261.63, 329.63, 392, 523.25, 392, 440, 329.63, 392];
    let step = 0;
    const tick = () => {
      playNote(context, melody[step % melody.length], context.currentTime);
      step += 1;
    };
    tick();
    musicTimerRef.current = window.setInterval(tick, 240);
    setMusicOn(true);
  }

  return (
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <div className="speed-lines" aria-hidden="true" />
        <nav className="topbar">
          <span className="brand">GBL<span>28</span></span>
          <span className="date">23 JUL · 2026</span>
        </nav>

        <div className="hero-photo" aria-hidden="true">
          <img src="./memories/gabriel-close.jpg" alt="" />
        </div>

        <div className="hero-copy">
          <p className="eyebrow">NOVA TEMPORADA DESBLOQUEADA</p>
          <h1 id="hero-title">
            Gabriel<br />
            <span>Barbosa Leme</span>
          </h1>
          <p className="hero-subtitle">
            Hoje começa a sua temporada 28.<br />
            Grid pronto. Caminho aberto. A gente junto.
          </p>

          <div className="start-lights" aria-label={`${lightsOn} de 5 luzes de largada acesas`}>
            {lights.map((light) => (
              <span key={light} className={light < lightsOn ? "on" : ""} />
            ))}
          </div>

          <button className="launch-button" onClick={launch} disabled={lightsOn > 0 && !started}>
            <span>{started ? "Ir para a carta" : lightsOn > 0 ? "Preparando a largada…" : "Começar a nova stint"}</span>
            <b aria-hidden="true">→</b>
          </button>
        </div>

        <div className="scroll-cue" aria-hidden="true">
          <span>SCROLL</span>
          <i />
        </div>
      </section>

      <div className={`journey ${started ? "visible" : ""}`} aria-hidden={!started}>
        <section className="season" id="temporada" aria-labelledby="season-title">
          <div className="section-number">01</div>
          <div className="season-intro">
            <p className="eyebrow purple">OBJETIVO PRINCIPAL</p>
            <h2 id="season-title">Que você se encontre.</h2>
            <p>
              Cara, neste aniversário eu desejo, de coração, que você se encontre na vida.
              Que essa nova empreitada na <strong>Psicologia</strong> seja um recomeço incrível —
              cheio de descobertas, desafios bons e motivos para ter orgulho de si.
            </p>
          </div>

          <div className="game-card" aria-label="Ficha da temporada">
            <div className="game-card-head">
              <span>PLAYER 01</span>
              <span>LV. 28</span>
            </div>
            <div className="player-row">
              <img src="./memories/brothers-couch.jpg" alt="Gui e Gabriel juntos no sofá" />
              <div>
                <small>PERSONAGEM</small>
                <h3>GABRIEL</h3>
                <p>Psicólogo em formação</p>
              </div>
            </div>
            <div className="stats">
              <span><b>∞</b> Potencial</span>
              <span><b>+1</b> Nova fase</span>
              <span><b>MAX</b> Irmão</span>
            </div>
          </div>
        </section>

        <section className="wishes" aria-labelledby="wishes-title">
          <div className="section-heading">
            <div className="section-number">02</div>
            <div>
              <p className="eyebrow cyan">SIDE QUESTS OBRIGATÓRIAS</p>
              <h2 id="wishes-title">Coisas que eu desejo para você</h2>
            </div>
          </div>
          <div className="wish-grid">
            {wishes.map((wish, index) => (
              <article className="wish-card" key={wish.title}>
                <span className="wish-index">0{index + 1}</span>
                <i aria-hidden="true">{wish.icon}</i>
                <h3>{wish.title}</h3>
                <p>{wish.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="memories" aria-labelledby="memories-title">
          <div className="section-heading">
            <div className="section-number">03</div>
            <div>
              <p className="eyebrow gold">SAVE FILES</p>
              <h2 id="memories-title">Algumas fases que já passamos juntos</h2>
            </div>
          </div>

          <div className="photo-track">
            <figure className="photo photo-wide">
              <img src="./memories/family-park.jpg" alt="A família reunida e sorrindo no parque" />
              <figcaption>Party completa · Curitiba, 2017</figcaption>
            </figure>
            <figure className="photo photo-tall">
              <img src="./memories/brothers-park.jpg" alt="Gabriel e Gui sorrindo juntos no parque" />
              <figcaption>Co-op desde sempre</figcaption>
            </figure>
            <figure className="photo photo-chaos">
              <img src="./memories/home-chaos.jpg" alt="Família reunida em casa com a cachorra no sofá" />
              <figcaption>Modo caos familiar ativado</figcaption>
            </figure>
            <figure className="photo photo-family">
              <img src="./memories/alice-party.jpg" alt="Gabriel, Gui, o pai e Alice brincando na piscina de bolinhas" />
              <figcaption>Nova geração entrou no servidor</figcaption>
            </figure>
          </div>
        </section>

        <section className="apartment" aria-labelledby="apartment-title">
          <div className="apartment-photo">
            <img src="./memories/family-home.jpg" alt="Gabriel, Gui e o pai reunidos em casa" />
          </div>
          <div className="apartment-copy">
            <p className="eyebrow pink">NOVO MAPA DISPONÍVEL</p>
            <h2 id="apartment-title">O apartamento de cima.</h2>
            <p>
              Uma vez, a mamãe disse que compraria o apartamento de cima para você morar,
              porque não conseguia imaginar o Gabriel vivendo longe dela.
            </p>
            <p>
              Não acho que ela tenha falado isso por mal. Mas acredito que, às vezes,
              a vida encontra um jeito curioso de fazer certas coisas acontecerem.
              No fim, você realmente morou no apartamento de cima.
            </p>
            <p className="big-line">Mas agora você não precisa mais ficar ali.</p>
            <p>
              Eu gostaria muito de ajudar você a encontrar o seu apartamento,
              onde quer que ele seja — até mesmo dentro da mesma casinha.
            </p>
          </div>
        </section>

        <section className="letter" id="carta" aria-labelledby="letter-title">
          <div className="letter-shell">
            <div className="letter-tag">MENSAGEM DO SEU NII-SAN</div>
            <p className="eyebrow purple">LINK ESTABELECIDO</p>
            <h2 id="letter-title">Meu irmão,</h2>
            <div className="letter-body">
              <p>
                Quero que você saiba como fico feliz ao ver a sua vontade de evoluir,
                de mudar e de sair da posição em que está hoje.
              </p>
              <p>
                Por mais distante que eu esteja fisicamente, penso em você todos os dias —
                e penso em você com felicidade. Desejo muito que você se encontre, meu irmão.
                E quero que saiba que estou contigo nesse caminho. Do meu jeito, talvez às vezes
                meio distante ou atrasado para retornar uma ligação, mas estou.
              </p>
              <blockquote>Porque o que importa é a nossa conexão. Eu sei disso.</blockquote>
              <p>
                Espero que você aceite esse meu pedido de conexão e saiba que caminho ao seu lado
                nessa jornada. Quero muito ouvir sobre suas novas aventuras, suas descobertas na
                escola nova e também sobre suas dificuldades. Quero compartilhar tudo isso com você.
              </p>
              <p>
                Eu sei que falar não é muito a sua praia, e está tudo bem. Eu continuo aqui.
                Estou aqui porque amo você e porque quero você na minha vida.
              </p>
              <p>
                Te amo, meu irmão. Tenha um aniversário maravilhoso. Que você encontre muita
                felicidade nesta nova temporada — e que ela seja só o começo de uma campanha incrível.
              </p>
            </div>

            <div className="signature">
              <span>Do seu nii-san,</span>
              <strong>Gui.</strong>
            </div>

            <div className="connection">
              <span className="connection-dot" />
              CONEXÃO ATIVA · NÃO EXPIRA
            </div>
          </div>
        </section>

        <section className="finish">
          <div className="finish-grid" aria-hidden="true" />
          <p className="eyebrow gold">TEMPORADA 28</p>
          <h2>Feliz aniversário,<br /><span>Gabriel.</span></h2>
          <p>Mais velocidade. Mais mundos. Mais vida.</p>
          <button className={`music-button ${musicOn ? "playing" : ""}`} onClick={toggleMusic}>
            <span aria-hidden="true">{musicOn ? "■" : "▶"}</span>
            {musicOn ? "Desligar trilha 16-bit" : "Ativar trilha 16-bit"}
          </button>
          <img src="./memories/brothers-couch.jpg" alt="Gui e Gabriel juntos" />
          <div className="final-mark">23 · 07 · 2026</div>
        </section>
      </div>
    </main>
  );
}
