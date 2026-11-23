"use client";

import { useEffect, useRef, useState } from "react";

const memories = [
  { tag: "THE FIRST TIME", title: "A lift, a little moment.", body: "I still remember seeing you for the first time in the lift. We didn't talk that day, but I remember wanting to have a conversation with you someday.", art: "lift" },
  { tag: "THE LITTLE EFFORTS", title: "Trying to find you.", body: "I looked for you for the next few months, hoping I would get a chance to talk to you. And when I finally found you, I somehow convinced you to talk to me.", art: "path" },
  { tag: "THAT FIRST MESSAGE", title: "A very happy me.", body: "I was the one who messaged you that day. Your reply was simple and normal, but honestly, I was so happy. I'll remember that feeling.", art: "letter" },
];

const letter = [
  "Miss Verma,",
  "Mujhe nahi pata main kaise bataun, kya bolun... But jab maine aapko first time dekha tha, tab se hi main aapke baare mein sochta tha. Ki aap kaun ho? Aapka naam kya hoga?",
  "Matlab, aapse baat karne ki ichha toh thi, but ye nahi pata tha ki kaise karun.",
  "Phir maine aapko khoob dhoondha, agle kuch mahino tak. But jab aap mili, tab se lekar aaj tak main bahut khush hoon.",
  "I don't know how to put all of this into words. I'm honestly not able to express it properly, but your existence makes everything feel so much better.",
  "Thank you for giving me a little space in your life. It genuinely means a lot to me.",
  "Umm... zyada toh nahi likhunga, kyunki mera likhna khatam hi nahi hoga aur aap thak jaogi. Hehe! ♡",
];

function Music({ active, onToggle }: { active: boolean; onToggle: () => void }) {
  return <button className="music-pill" onClick={onToggle} aria-label={active ? "Pause music" : "Play music"}><span className={active ? "equalizer playing" : "equalizer"}><i/><i/><i/></span>{active ? "Music on" : "Play music"}</button>;
}

export default function Home() {
  const [screen, setScreen] = useState(0);
  const [musicOn, setMusicOn] = useState(false);
  const [answer, setAnswer] = useState<"yes" | "think" | null>(null);
  const audioRef = useRef<{ctx: AudioContext; timers: number[]; nodes: OscillatorNode[]} | null>(null);

  const stopMusic = () => {
    if (!audioRef.current) return;
    audioRef.current.timers.forEach(clearTimeout);
    audioRef.current.nodes.forEach(n => { try { n.stop(); } catch {} });
    audioRef.current.ctx.close();
    audioRef.current = null;
    setMusicOn(false);
  };

  const startMusic = async () => {
    if (audioRef.current) { stopMusic(); return; }
    const AudioCtx = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    await ctx.resume();
    const master = ctx.createGain(); master.gain.value = 0.12; master.connect(ctx.destination);
    const notes = [261.63,329.63,392.00,329.63,293.66,349.23,440.00,349.23,261.63,329.63,392.00,523.25,440.00,392.00,329.63,293.66];
    const nodes: OscillatorNode[] = [];
    const timers: number[] = [];
    const play = (freq: number, at: number, duration: number) => {
      const osc = ctx.createOscillator(); const gain = ctx.createGain();
      osc.type = "sine"; osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, at); gain.gain.exponentialRampToValueAtTime(0.18, at + 0.035); gain.gain.exponentialRampToValueAtTime(0.0001, at + duration);
      osc.connect(gain); gain.connect(master); osc.start(at); osc.stop(at + duration + 0.03); nodes.push(osc);
    };
    const schedule = () => {
      if (!audioRef.current) return;
      const start = ctx.currentTime + 0.08;
      notes.forEach((n,i) => { play(n,start+i*0.48,0.82); if (i%4===0) play(n/2,start+i*0.48,1.35); });
      const timer = window.setTimeout(schedule, notes.length*480);
      timers.push(timer);
    };
    audioRef.current = {ctx,timers,nodes}; schedule(); setMusicOn(true);
  };

  useEffect(() => () => { if (audioRef.current) { audioRef.current.timers.forEach(clearTimeout); audioRef.current.ctx.close(); } }, []);

  const next = () => { setScreen(s => Math.min(4, s+1)); window.scrollTo({top:0,behavior:"smooth"}); };
  const back = () => { setScreen(s => Math.max(0,s-1)); setAnswer(null); window.scrollTo({top:0,behavior:"smooth"}); };
  const toggleMusic = () => { if (audioRef.current) stopMusic(); else void startMusic(); };

  return <main className="site-shell">
    <div className="grain"/>
    <div className="ambient a1"/><div className="ambient a2"/><div className="ambient a3"/>
    <div className="stars" aria-hidden="true">{Array.from({length:24},(_,i)=><span key={i} style={{left:`${(i*37)%97}%`,top:`${(i*53)%94}%`,animationDelay:`${(i%7)*.7}s`}}>✦</span>)}</div>
    <header className="topbar"><span className="brand">a little note <b>♡</b></span><Music active={musicOn} onToggle={toggleMusic}/></header>
    <div className="progress" aria-label={`Screen ${screen+1} of 5`}><span style={{width:`${(screen+1)*20}%`}}/></div>

    {screen===0 && <section className="screen hero-screen">
      <div className="hero-art"><div className="halo halo-one"/><div className="halo halo-two"/><div className="hero-heart">♥</div><span className="orbit orbit-one">✧</span><span className="orbit orbit-two">♡</span><span className="orbit orbit-three">✦</span><span className="petal p1"/><span className="petal p2"/><span className="petal p3"/></div>
      <p className="eyebrow">MADE WITH A LITTLE EXTRA CARE</p>
      <h1>Hey, Miss Verma! <em>♡</em></h1>
      <p className="lead">I hope this little corner of the internet makes you smile.</p>
      <p className="soft-line">Because some people deserve a little extra effort.</p>
      <button className="primary-btn" onClick={()=>{ if(!audioRef.current) void startMusic(); next(); }}>Take a little look <span>→</span></button>
      <span className="tiny-note">a tiny something, just for you</span>
    </section>}

    {screen===1 && <section className="screen memory-screen">
      <p className="eyebrow">A MEMORY I STILL REMEMBER</p><h2>It started with a<br/><em>little moment...</em></h2>
      <p className="section-intro">Some moments are small, but somehow they stay.</p>
      <div className="memory-grid">{memories.map((m,i)=><article className="memory-card" key={m.tag}>
        <div className={`memory-art ${m.art}`}><div className="art-glow"/>{m.art==="lift" ? <div className="elevator"><div className="lift-seam"/><span>♡</span></div> : m.art==="path" ? <div className="little-path"><i/><i/><i/><i/><b>✦</b></div> : <div className="envelope"><div className="envelope-heart">♡</div></div>}<span className="art-spark">✧</span></div>
        <div className="memory-copy"><span className="card-tag">{m.tag}</span><h3>{m.title}</h3><p>{m.body}</p></div>
      </article>)}</div>
      <button className="primary-btn" onClick={next}>There's a little more <span>→</span></button>
    </section>}

    {screen===2 && <section className="screen letter-screen">
      <p className="eyebrow">A FEW WORDS FROM ME</p><h2>Something I wanted<br/><em>to tell you...</em></h2>
      <div className="letter-wrap"><div className="letter-top">✧ &nbsp; a note for you &nbsp; ✧</div><article className="letter-paper">
        {letter.map((p,i)=>i===0?<h3 key={i}>{p}</h3>:<p key={i}>{p}</p>)}
        <div className="letter-sign">with a little courage, <span>♡</span></div>
      </article></div>
      <button className="primary-btn" onClick={next}>One last thing... <span>→</span></button>
    </section>}

    {screen===3 && <section className="screen question-screen">
      <div className="question-flower">✿</div><p className="eyebrow">NO PRESSURE, JUST A LITTLE QUESTION</p>
      <h2>So, Miss Verma...<br/><em>can I ask you something?</em></h2>
      <div className="question-card"><div className="big-heart">♡</div><p>Would you like to be my friend?</p><span>I'd be really happy if you said yes.</span>
        <div className="answer-row"><button className="yes-btn" onClick={()=>setAnswer("yes")}>Yesssss! 💗</button><button className="think-btn" onClick={()=>setAnswer("think")}>Let me think... 👀</button></div>
        {answer==="yes" && <div className="response"><strong>Yayyy! ♡</strong><span>That just made my day. Thank you, Miss Verma!</span><div className="confetti">✦　♡　✧　✿　♡　✦</div></div>}
        {answer==="think" && <div className="response gentle"><strong>Of course! ♡</strong><span>Take your time. No hurry at all.</span></div>}
      </div>
      <p className="footer-note">Whatever your answer, thank you for reading this. ♡</p>
    </section>}

    {screen===4 && <section className="screen finale-screen">
      <div className="finale-heart">♡</div><p className="eyebrow">THE END... OR A LITTLE BEGINNING?</p>
      <h2>Thank you for<br/><em>being you.</em></h2><p className="lead">I hope this made you smile, even just a little.</p>
      <p className="soft-line">— made with care, just for you ♡</p>
      <button className="secondary-btn" onClick={back}>Read it again ↺</button>
    </section>}

    {screen>0 && <button className="back-btn" onClick={back}>← back</button>}
    <footer className="site-footer">a small page on the internet, with a big smile in mind <span>♡</span></footer>
  </main>;
}
