const fs = require('fs');

let code = fs.readFileSync('src/App.jsx', 'utf8');

// The floating button was only injected in the final return. Let's inject it in ALL wrappers.
// Actually, it's easier to just do a string replacement on each specific return block.

// 1. Inject FloatingHomeButton in 'quiz_result'
code = code.replace(
  '<div className="app scroll" key={animKey}>\n        <style>{G}</style>',
  '<div className="app scroll" key={animKey}>\n        <FloatingHomeButton onClick={() => goTo("home")} />\n        <style>{G}</style>'
);

// 2. Inject into 'quiz' (actually quiz had `className="app"` so it might have been injected)
// Let's check if it's there.
code = code.replace(
  '<div className="app" key={`${animKey}_${quizStep}`}',
  '<div className="app" key={`${animKey}_${quizStep}`}' // just referencing it
);

// We need to be careful not to duplicate if it's already there. Let's just remove the bad regex inject and do it manually.
code = code.replace(
  '{view !== "home" && !transitioning && <FloatingHomeButton onClick={() => goTo("home")} />}',
  '' // remove from final return
);

// Now manually inject exactly where we need it:
// A) 'quiz_result' (already handled above if we just do it)
// B) 'reading_detail'
code = code.replace(
  '<div className="app scroll" key={`${animKey}_${currentReading.id}`}>\n        <style>{G}</style>',
  '<div className="app scroll" key={`${animKey}_${currentReading.id}`}>\n        <FloatingHomeButton onClick={() => goTo("home")} />\n        <style>{G}</style>'
);

// C) 'catalog'
code = code.replace(
  '<div className="app scroll" key={animKey}>\n        <style>{G}</style>\n        <Topbar onBack={() => goTo("home")}',
  '<div className="app scroll" key={animKey}>\n        <FloatingHomeButton onClick={() => goTo("home")} />\n        <style>{G}</style>\n        <Topbar onBack={() => goTo("home")}'
);

// D) 'category'
code = code.replace(
  '<div className="app scroll" key={`${animKey}_${selectedCategory}`}>\n        <style>{G}</style>',
  '<div className="app scroll" key={`${animKey}_${selectedCategory}`}>\n        <FloatingHomeButton onClick={() => goTo("home")} />\n        <style>{G}</style>'
);

// E) 'quiz' already got it from the regex because it's `<div className="app" key=...>`
// Wait, the regex replaced `<div className="app"`, so `quiz` HAS it! 
// Let's remove the regex ones and re-do carefully.
code = code.replace(/{view !== "home" && !transitioning && <FloatingHomeButton onClick=\{\(\) => goTo\("home"\)\} \/>}/g, '');

code = code.replace(
  '<div className="app" key={`${animKey}_${quizStep}`}',
  '<div className="app" key={`${animKey}_${quizStep}`}>\n        <FloatingHomeButton onClick={() => goTo("home")} />'
);

// F) Final fallback
code = code.replace(
  '<div className="app"><style>{G}</style>',
  '<div className="app">\n        <FloatingHomeButton onClick={() => goTo("home")} />\n        <style>{G}</style>'
);

// 3. Add an explicit 'volver a inicio' button to the quiz result grid
code = code.replace(
  '<button className="btn-ghost" onClick={startQuiz} style={{ flex: 1, fontSize: 13 }}>repetir quiz</button>\n            </div>\n          </div>',
  '<button className="btn-ghost" onClick={startQuiz} style={{ flex: 1, fontSize: 13 }}>repetir quiz</button>\n            </div>\n            <button className="btn-ghost" onClick={() => goTo("home")} style={{ width: "100%", fontSize: 14, padding: "12px", marginTop: 4, background: P.warm, color: P.casiNegro }}>← volver a inicio</button>\n          </div>'
);

fs.writeFileSync('src/App.jsx', code, 'utf8');
console.log('App.jsx fixed successfully!');
