import { useState } from "react";

const artists = [
  { name: "The Weeknd", style: "large", x: "50%", y: "35%", color: "violet" },
  { name: "Rema", style: "medium", x: "25%", y: "62%", color: "blue" },
  { name: "Playboi Carti", style: "medium", x: "75%", y: "65%", color: "pink" },
  { name: "Sia", style: "small", x: "19%", y: "24%", color: "gold" },
  { name: "Michael Jackson", style: "small", x: "83%", y: "22%", color: "cyan" }
];

const tracks = [
  { title: "After Hours", artist: "The Weeknd", time: "Sample · 4:12" },
  { title: "Reason", artist: "Rema", time: "Sample · 3:16" },
  { title: "Unstoppable", artist: "Sia", time: "Sample · 3:37" }
];

export default function App() {
  const [period, setPeriod] = useState("6 months");
  const [selected, setSelected] = useState("The Weeknd");

  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark">✦</span> LISTENING ATLAS</a>
        <span className="sample-tag">DEMO DATA</span>
      </header>

      <section className="hero">
        <p className="eyebrow">YOUR PERSONAL SOUND UNIVERSE</p>
        <h1>Every sound leaves<br /><em>a constellation.</em></h1>
        <p className="intro">Explore the artists, moments and memories that shape your listening universe.</p>
        <div className="periods" aria-label="Listening period">
          {["4 weeks", "6 months", "Lifetime"].map((item) => (
            <button key={item} className={period === item ? "active" : ""} onClick={() => setPeriod(item)}>{item}</button>
          ))}
        </div>
      </section>

      <section className="grid">
        <article className="panel constellation-panel">
          <div className="panel-heading">
            <div><p className="eyebrow">THE SOUND MAP</p><h2>Artist constellation</h2></div>
            <span className="live-dot">● <small>Illustrative</small></span>
          </div>
          <div className="universe" role="group" aria-label="Select an artist constellation">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            {artists.map((artist) => (
              <button key={artist.name} className={`star ${artist.style} ${artist.color} ${selected === artist.name ? "chosen" : ""}`} style={{ left: artist.x, top: artist.y }} onClick={() => setSelected(artist.name)} aria-pressed={selected === artist.name} aria-label={`Select ${artist.name}`}>
                <span />{artist.name}
              </button>
            ))}
          </div>
          <p className="selection">Selected constellation: <strong>{selected}</strong></p>
        </article>

        <article className="panel pulse-panel">
          <p className="eyebrow">LISTENING RHYTHM</p><h2>Your listening pulse</h2>
          <div className="pulse-number">128 <small>hrs</small></div>
          <p className="muted">Illustrative listening time · {period}</p>
          <div className="bars" aria-label="Illustrative weekly listening activity">
            {[36, 58, 42, 78, 52, 92, 66].map((height, i) => <span key={i} style={{ height: height + "%" }} />)}
          </div>
          <div className="days"><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span></div>
        </article>
      </section>

      <section className="lower-grid">
        <article className="panel">
          <p className="eyebrow">RECENT TRANSMISSIONS</p><h2>Last heard</h2>
          <div className="track-list">{tracks.map((track, i) => <div className="track" key={track.title}><span className="track-index">0{i + 1}</span><div><strong>{track.title}</strong><p>{track.artist}</p></div><small>{track.time}</small></div>)}</div>
        </article>
        <article className="panel milestone">
          <p className="eyebrow">MILESTONE LOG</p><h2>Signals from your journey</h2>
          <div className="milestone-item"><span>✧</span><div><strong>New orbit discovered</strong><p>A new favourite artist enters your map.</p></div></div>
          <div className="milestone-item"><span>☄</span><div><strong>Listening streak</strong><p>Your next personal milestone awaits.</p></div></div>
        </article>
      </section>
      <footer>LISTENING ATLAS <span>·</span> SAMPLE DATA ONLY <span>·</span> BUILT FOR THE CURIOUS</footer>
    </main>
  );
}
