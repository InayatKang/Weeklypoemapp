import { useState, useEffect } from "react";

const POEMS = [
  {
    title: "The Road Not Taken",
    author: "Robert Frost",
    year: "1916",
    theme: "Adventure & Choice",
    lines: [
      "Two roads diverged in a yellow wood,",
      "And sorry I could not travel both",
      "And be one traveler, long I stood",
      "And looked down one as far as I could",
      "To where it bent in the undergrowth;",
      "",
      "I shall be telling this with a sigh",
      "Somewhere ages and ages hence:",
      "Two roads diverged in a wood, and I—",
      "I took the one less traveled by,",
      "And that has made all the difference.",
    ],
    reflection: "Every fork in life's road is irreversible. What roads have you left untaken?",
  },
  {
    title: "If—",
    author: "Rudyard Kipling",
    year: "1910",
    theme: "Adversity & Character",
    lines: [
      "If you can keep your head when all about you",
      "Are losing theirs and blaming it on you,",
      "If you can trust yourself when all men doubt you,",
      "But make allowance for their doubting too;",
      "",
      "If you can meet with Triumph and Disaster",
      "And treat those two impostors just the same;",
      "If you can fill the unforgiving minute",
      "With sixty seconds' worth of distance run—",
      "Yours is the Earth and everything that's in it,",
      "And—which is more—you'll be a Man, my son!",
    ],
    reflection: "Triumph and disaster are both imposters. How do you hold steady through either?",
  },
  {
    title: "Invictus",
    author: "William Ernest Henley",
    year: "1875",
    theme: "Resilience & Will",
    lines: [
      "Out of the night that covers me,",
      "Black as the pit from pole to pole,",
      "I thank whatever gods may be",
      "For my unconquerable soul.",
      "",
      "In the fell clutch of circumstance",
      "I have not winced nor cried aloud.",
      "Under the bludgeonings of chance",
      "My head is bloody, but unbowed.",
      "",
      "I am the master of my fate,",
      "I am the captain of my soul.",
    ],
    reflection: "Written while Henley endured tuberculosis of the bone. What is your unconquerable truth?",
  },
  {
    title: "Still I Rise",
    author: "Maya Angelou",
    year: "1978",
    theme: "Triumph Over Adversity",
    lines: [
      "You may write me down in history",
      "With your bitter, twisted lies,",
      "You may trod me in the very dirt",
      "But still, like dust, I'll rise.",
      "",
      "Does my sassiness upset you?",
      "Why are you beset with gloom?",
      "'Cause I walk like I've got oil wells",
      "Pumping in my living room.",
      "",
      "Just like moons and like suns,",
      "With the certainty of tides,",
      "Just like hopes springing high,",
      "Still I'll rise.",
    ],
    reflection: "Rising is not just survival — it is a declaration. What are you rising from?",
  },
  {
    title: "The Love Song of J. Alfred Prufrock (excerpt)",
    author: "T.S. Eliot",
    year: "1915",
    theme: "Love & Hesitation",
    lines: [
      "Let us go then, you and I,",
      "When the evening is spread out against the sky",
      "Like a patient etherized upon a table;",
      "",
      "Do I dare",
      "Disturb the universe?",
      "In a minute there is time",
      "For decisions and revisions which a minute will reverse.",
      "",
      "I have measured out my life with coffee spoons.",
      "I grow old... I grow old...",
      "I shall wear the bottoms of my trousers rolled.",
    ],
    reflection: "The tragedy of a life spent asking 'Do I dare?' — what have you been putting off?",
  },
  {
    title: "Ozymandias",
    author: "Percy Bysshe Shelley",
    year: "1818",
    theme: "Legacy & Impermanence",
    lines: [
      "I met a traveller from an antique land,",
      "Who said: 'Two vast and trunkless legs of stone",
      "Stand in the desert. Near them, on the sand,",
      "Half sunk, a shattered visage lies.'",
      "",
      "'My name is Ozymandias, King of Kings;",
      "Look on my Works, ye Mighty, and despair!'",
      "Nothing beside remains. Round the decay",
      "Of that colossal Wreck, boundless and bare",
      "The lone and level sands stretch far away.",
    ],
    reflection: "All empires of pride dissolve into sand. What will endure of what you build?",
  },
  {
    title: "Do Not Go Gentle into That Good Night",
    author: "Dylan Thomas",
    year: "1951",
    theme: "Life's Fire & Mortality",
    lines: [
      "Do not go gentle into that good night,",
      "Old age should burn and rave at close of day;",
      "Rage, rage against the dying of the light.",
      "",
      "Though wise men at their end know dark is right,",
      "Because their words had forked no lightning they",
      "Do not go gentle into that good night.",
      "",
      "And you, my father, there on the sad height,",
      "Curse, bless, me now with your fierce tears, I pray.",
      "Do not go gentle into that good night.",
    ],
    reflection: "Written for his dying father. Are you burning brightly with the time you have?",
  },
  {
    title: "The Charge of the Light Brigade (excerpt)",
    author: "Alfred Lord Tennyson",
    year: "1854",
    theme: "Courage & Sacrifice",
    lines: [
      "Half a league, half a league,",
      "Half a league onward,",
      "All in the valley of Death",
      "Rode the six hundred.",
      "",
      "'Forward, the Light Brigade!",
      "Charge for the guns!' he said.",
      "Into the valley of Death",
      "Rode the six hundred.",
      "",
      "Theirs not to reason why,",
      "Theirs but to do and die.",
    ],
    reflection: "Courage asks us to ride forward even knowing the odds. When have you charged into your valley?",
  },
  {
    title: "Sonnet 18",
    author: "William Shakespeare",
    year: "1609",
    theme: "Love & Eternity",
    lines: [
      "Shall I compare thee to a summer's day?",
      "Thou art more lovely and more temperate:",
      "Rough winds do shake the darling buds of May,",
      "And summer's lease hath all too short a date.",
      "",
      "But thy eternal summer shall not fade,",
      "Nor lose possession of that fair thou ow'st,",
      "Nor shall death brag thou wand'rest in his shade,",
      "When in eternal lines to Time thou grow'st.",
      "",
      "So long as men can breathe, or eyes can see,",
      "So long lives this, and this gives life to thee.",
    ],
    reflection: "Love made permanent through words. What do you wish to preserve against time's erasure?",
  },
  {
    title: "The Wanderer (excerpt, translated)",
    author: "Anonymous (Old English, ~10th c.)",
    year: "~975 AD",
    theme: "Solitude & Endurance",
    lines: [
      "Often the solitary one finds grace for himself",
      "the mercy of the Lord, although he, sorry-hearted,",
      "must for a long time move by hand",
      "along the water-ways, the ice-cold sea,",
      "tread the paths of exile.",
      "",
      "Where is the horse gone? Where the rider?",
      "Where the giver of treasure?",
      "Where are the seats at the feast?",
      "Where are the revels in the hall?",
      "Alas for the bright cup!",
      "All is hardship on earth.",
    ],
    reflection: "A thousand years old, and still true: all passes. What remains when the hall is empty?",
  },
  {
    title: "Song of the Open Road (excerpt)",
    author: "Walt Whitman",
    year: "1856",
    theme: "Adventure & Freedom",
    lines: [
      "Afoot and light-hearted I take to the open road,",
      "Healthy, free, the world before me,",
      "The long brown path before me leading wherever I choose.",
      "",
      "Henceforth I ask not good-fortune, I myself am good-fortune,",
      "Henceforth I whimper no more, postpone no more, need nothing,",
      "Done with indoor complaints, libraries, querulous criticisms,",
      "Strong and content I travel the open road.",
      "",
      "Allons! The road is before us!",
      "It is safe — I have tried it — my own feet have tried it well.",
    ],
    reflection: "Whitman demands we stop waiting. What open road are you postponing stepping onto?",
  },
  {
    title: "Ode on a Grecian Urn (excerpt)",
    author: "John Keats",
    year: "1819",
    theme: "Beauty, Truth & Time",
    lines: [
      "Thou still unravish'd bride of quietness,",
      "Thou foster-child of silence and slow time,",
      "Sylvan historian, who canst thus express",
      "A flowery tale more sweetly than our rhyme.",
      "",
      "Bold Lover, never, never canst thou kiss,",
      "Though winning near the goal — yet, do not grieve;",
      "She cannot fade, though thou hast not thy bliss,",
      "For ever wilt thou love, and she be fair!",
      "",
      "'Beauty is truth, truth beauty' — that is all",
      "Ye know on earth, and all ye need to know.",
    ],
    reflection: "Keats, dying of tuberculosis at 25, found eternity in a frozen moment. Where do you find yours?",
  },
];

function getWeekNumber(date) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil(((d - yearStart) / 86400000 + 1) / 7);
}

function getDaysUntilNextWeek() {
  const now = new Date();
  const day = now.getDay();
  const daysUntilMonday = day === 0 ? 1 : 8 - day;
  return daysUntilMonday;
}

export default function WeeklyPoem() {
  const [revealed, setRevealed] = useState(false);
  const [showReflection, setShowReflection] = useState(false);
  const [currentLine, setCurrentLine] = useState(-1);

  const now = new Date();
  const weekIndex = (getWeekNumber(now) + now.getFullYear()) % POEMS.length;
  const poem = POEMS[weekIndex];
  const daysLeft = getDaysUntilNextWeek();

  useEffect(() => {
    const timer = setTimeout(() => setRevealed(true), 300);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!revealed) return;
    let i = 0;
    const interval = setInterval(() => {
      setCurrentLine(i);
      i++;
      if (i >= poem.lines.length) clearInterval(interval);
    }, 120);
    return () => clearInterval(interval);
  }, [revealed, poem.lines.length]);

  const themeColors = {
    "Adventure & Choice": "#c8a96e",
    "Adversity & Character": "#9e7fb0",
    "Resilience & Will": "#6e9ec8",
    "Triumph Over Adversity": "#c86e6e",
    "Love & Hesitation": "#c87db0",
    "Legacy & Impermanence": "#8fae8f",
    "Life's Fire & Mortality": "#e07a5f",
    "Courage & Sacrifice": "#c8a040",
    "Love & Eternity": "#e8a0b0",
    "Solitude & Endurance": "#8faec8",
    "Adventure & Freedom": "#7dba84",
    "Beauty, Truth & Time": "#b09060",
  };

  const accent = themeColors[poem.theme] || "#c8a96e";

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0d0c0a",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      color: "#e8e0d0",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "0",
      overflowX: "hidden",
    }}>
      {/* Texture overlay */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0,
        backgroundImage: `radial-gradient(ellipse at 20% 20%, rgba(200,169,110,0.05) 0%, transparent 60%),
          radial-gradient(ellipse at 80% 80%, rgba(110,158,200,0.04) 0%, transparent 60%)`,
      }} />

      <div style={{
        position: "relative", zIndex: 1,
        width: "100%", maxWidth: "480px",
        padding: "48px 28px 60px",
        minHeight: "100vh",
        display: "flex", flexDirection: "column",
      }}>

        {/* Header */}
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          marginBottom: "44px",
          opacity: revealed ? 1 : 0,
          transform: revealed ? "translateY(0)" : "translateY(-10px)",
          transition: "all 0.8s ease",
        }}>
          <div>
            <div style={{
              fontSize: "10px", letterSpacing: "4px", textTransform: "uppercase",
              color: accent, fontFamily: "'Georgia', serif", marginBottom: "4px",
            }}>
              This Week's Verse
            </div>
            <div style={{ fontSize: "11px", color: "#5a5448", letterSpacing: "1px" }}>
              New poem in {daysLeft} day{daysLeft !== 1 ? "s" : ""}
            </div>
          </div>
          <div style={{
            fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase",
            color: "#3a3530", border: `1px solid #2a2520`,
            padding: "6px 12px", borderRadius: "2px",
          }}>
            Wk {getWeekNumber(now)}
          </div>
        </div>

        {/* Theme badge */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: "8px",
          marginBottom: "32px",
          opacity: revealed ? 1 : 0,
          transition: "all 1s ease 0.3s",
        }}>
          <div style={{
            width: "28px", height: "1px", background: accent,
          }} />
          <span style={{
            fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase",
            color: accent,
          }}>{poem.theme}</span>
        </div>

        {/* Title */}
        <h1 style={{
          fontSize: "clamp(26px, 7vw, 36px)",
          fontWeight: "normal",
          lineHeight: 1.2,
          marginBottom: "8px",
          letterSpacing: "-0.5px",
          color: "#f0e8d8",
          opacity: revealed ? 1 : 0,
          transform: revealed ? "translateY(0)" : "translateY(12px)",
          transition: "all 1s ease 0.4s",
        }}>
          {poem.title}
        </h1>

        {/* Author & Year */}
        <div style={{
          fontSize: "13px", color: "#7a6e60",
          marginBottom: "44px",
          fontStyle: "italic",
          opacity: revealed ? 1 : 0,
          transition: "all 1s ease 0.5s",
        }}>
          {poem.author} · {poem.year}
        </div>

        {/* Divider */}
        <div style={{
          width: "100%", height: "1px",
          background: `linear-gradient(to right, ${accent}40, transparent)`,
          marginBottom: "40px",
        }} />

        {/* Poem lines */}
        <div style={{
          flex: 1,
          fontSize: "clamp(15px, 4vw, 17px)",
          lineHeight: "1.9",
          letterSpacing: "0.2px",
          color: "#d8d0c0",
        }}>
          {poem.lines.map((line, i) => (
            <div key={i} style={{
              opacity: currentLine >= i ? 1 : 0,
              transform: currentLine >= i ? "translateX(0)" : "translateX(-8px)",
              transition: "all 0.5s ease",
              minHeight: line === "" ? "0.9em" : undefined,
              color: line === "" ? "transparent" : "#d8d0c0",
            }}>
              {line || "\u00a0"}
            </div>
          ))}
        </div>

        {/* Reflection toggle */}
        {currentLine >= poem.lines.length - 1 && (
          <div style={{ marginTop: "52px" }}>
            <div style={{
              height: "1px",
              background: `linear-gradient(to right, transparent, ${accent}30, transparent)`,
              marginBottom: "32px",
            }} />

            <button
              onClick={() => setShowReflection(!showReflection)}
              style={{
                background: "none",
                border: `1px solid ${showReflection ? accent : "#2a2520"}`,
                color: showReflection ? accent : "#4a4438",
                padding: "12px 24px",
                fontSize: "10px",
                letterSpacing: "3px",
                textTransform: "uppercase",
                cursor: "pointer",
                transition: "all 0.4s ease",
                width: "100%",
                fontFamily: "'Georgia', serif",
              }}
            >
              {showReflection ? "Close Reflection" : "Reflect →"}
            </button>

            {showReflection && (
              <div style={{
                marginTop: "24px",
                padding: "24px",
                borderLeft: `2px solid ${accent}`,
                background: `${accent}08`,
                fontSize: "14px",
                lineHeight: "1.8",
                color: "#b8b0a0",
                fontStyle: "italic",
                animation: "fadeIn 0.5s ease",
              }}>
                {poem.reflection}
              </div>
            )}
          </div>
        )}

        {/* Footer */}
        <div style={{
          marginTop: "60px",
          paddingTop: "24px",
          borderTop: "1px solid #1a1814",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: "10px",
          color: "#2e2a24",
          letterSpacing: "2px",
          textTransform: "uppercase",
        }}>
          <span>Weekly Verse</span>
          <span style={{ color: "#3a3530" }}>{POEMS.length} poems in rotation</span>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        button:hover {
          background: rgba(200,169,110,0.05) !important;
        }
      `}</style>
    </div>
  );
}
