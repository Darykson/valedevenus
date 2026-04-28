const fs = require('fs');

let code = fs.readFileSync('src/App.jsx', 'utf8');

// 1. Inject Constants
const consts = `
const RECURSOS = [
  { emoji: "✨", label: "mis mazos y todo lo que uso!", url: "#" },
  { emoji: "📖", label: "biblioteca", url: "#" },
  { emoji: "📚", label: "7 libros de tarot: full review", url: "#" },
  { emoji: "🃏", label: "imprime tu mazo", url: "#" },
  { emoji: "📝", label: "tarot journal", url: "#" }
];

const SOCIAL_LINKS = [
  { label: "tiktok", url: "https://www.tiktok.com/@valedevenus" },
  { label: "instagram", url: "https://www.instagram.com/valedevenus" }
];
`;
code = code.replace(
  'const ZOOM_EXTRA = { mxn: 200, usd: 15 };\nconst WA_LINK = "https://wa.me/message/VSGZ74K33MWYO1";',
  'const ZOOM_EXTRA = { mxn: 200, usd: 15 };\nconst WA_LINK = "https://wa.me/message/VSGZ74K33MWYO1";\n' + consts
);

// 2. Inject Components
const comps = `
const RecursosSection = () => (
  <div style={{ padding: "20px 22px 24px", marginBottom: 16 }}>
    <p style={{ fontSize: 12, color: P.muted, marginBottom: 14, fontWeight: 700, display: "flex", alignItems: "center", gap: 5 }}>
      <SpiralSVG size={13} color={P.acento} opacity={0.7} /> recursos para descargar
    </p>
    <div style={{ display: "grid", gap: 10 }}>
      {RECURSOS.map((r, i) => (
        <a key={i} href={r.url} target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>
          <div style={{ background: P.card, borderRadius: 32, padding: "20px 24px", display: "flex", alignItems: "center", gap: 12, transition: "all .2s", cursor: "pointer", border: "none" }}
            onMouseOver={e => e.currentTarget.style.transform = "translateY(-2px)"}
            onMouseOut={e => e.currentTarget.style.transform = "translateY(0)"}>
            <span style={{ fontSize: 20 }}>{r.emoji}</span>
            <span style={{ fontFamily: "'Nunito'", fontSize: 15, fontWeight: 800, color: P.casiNegro }}>{r.label}</span>
            <span style={{ marginLeft: "auto", color: P.acento, fontSize: 16, fontWeight: 800 }}>→</span>
          </div>
        </a>
      ))}
    </div>
  </div>
);

const FooterSection = () => (
  <div style={{ padding: "32px 22px 40px", textAlign: "center", background: P.greenDark, borderTopLeftRadius: 32, borderTopRightRadius: 32, marginTop: 20 }}>
    <div style={{ display: "flex", justifyContent: "center", gap: 16, marginBottom: 24 }}>
      {SOCIAL_LINKS.map(link => (
        <a key={link.label} href={link.url} target="_blank" rel="noreferrer" style={{ background: P.acento, color: P.blanco, textDecoration: "none", padding: "10px 20px", borderRadius: 999, fontFamily: "'Nunito'", fontSize: 14, fontWeight: 800, border: "none" }}>
          {link.label}
        </a>
      ))}
    </div>
    <p style={{ fontSize: 12, color: P.greenLight, opacity: 0.7, fontWeight: 600 }}>@valedevenus {new Date().getFullYear()}</p>
  </div>
);

const FloatingHomeButton = ({ onClick }) => (
  <button onClick={onClick} style={{ position: "fixed", bottom: 24, right: 24, background: P.naranja, color: P.blanco, border: "none", borderRadius: 999, padding: "14px 24px", display: "flex", alignItems: "center", gap: 8, zIndex: 999, boxShadow: "0 8px 24px rgba(196,100,40,0.35)", fontFamily: "'Nunito'", fontWeight: 800, cursor: "pointer", fontSize: 15 }}>
    <Star4SVG size={14} color={P.blanco} /> inicio
  </button>
);
`;
code = code.replace(
  'export default function App() {',
  comps + '\nexport default function App() {'
);

// 3. Add to Home view
code = code.replace(
  '<div style={{ padding: "16px 22px", display: "flex", justifyContent: "center", alignItems: "center" }}>\n        <p style={{ fontSize: 12, color: P.muted, fontWeight: 700, display: "flex", alignItems: "center", gap: 5 }}>\n          @valedevenus <Star4SVG size={8} color={P.acento} opacity={0.7} />\n        </p>\n      </div>',
  '<FooterSection />'
);

code = code.replace(
  '        })}\n      </div>\n\n      <Divider />\n\n      <div style={{ padding: "22px 22px 24px", marginBottom: 16 }}>\n        <p style={{ fontSize: 12, color: P.muted, marginBottom: 14, fontWeight: 700, display: "flex", alignItems: "center", gap: 5 }}>\n          <SpiralSVG size={13} color={P.acento} opacity={0.7} /> cómo trabajo',
  '        })}\n      </div>\n\n      <Divider />\n\n      <RecursosSection />\n\n      <Divider />\n\n      <div style={{ padding: "22px 22px 24px", marginBottom: 16 }}>\n        <p style={{ fontSize: 12, color: P.muted, marginBottom: 14, fontWeight: 700, display: "flex", alignItems: "center", gap: 5 }}>\n          <SpiralSVG size={13} color={P.acento} opacity={0.7} /> cómo trabajo'
);

// 4. Add FloatingHomeButton everywhere (except home)
// To do this simply, we can replace the main layout wrapper or add it right before the App returns.
// Wait, replacing "return (\n    <div className="app"" with "return (\n    <div className="app"..."
// But there are multiple returns! Let's do a regex to add {view !== 'home' && <FloatingHomeButton onClick={() => goTo("home")} />} right inside the <div className="app"> wrappers.
// We'll replace '<div className="app"' with '<div className="app">\n      {view !== "home" && !transitioning && <FloatingHomeButton onClick={() => goTo("home")} />}'

code = code.replace(
  /<div className="app"[^>]*>/g,
  match => match + '\n      {view !== "home" && !transitioning && <FloatingHomeButton onClick={() => goTo("home")} />}'
);

// 5. One minor thing: "no falto acceso a Home en todas las paginas". The topbar back button is good, but the floating button is better.
// The replace above will inject it everywhere. Since the "app" class wrapper is the root for each view, this is perfect.

fs.writeFileSync('src/App.jsx', code, 'utf8');
console.log('App.jsx updated successfully!');
