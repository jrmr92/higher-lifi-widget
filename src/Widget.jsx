export default function Widget() {
  return (
    <div style={{ padding: "1rem", border: "2px solid #4caf50", borderRadius: "8px" }}>
      <h2>Higher Lifi Widget</h2>
      <p>Willkommen im ersten Widget. Hier kannst du später deine Logik einbauen.</p>
      <button onClick={() => alert("Widget funktioniert!")}>
        Klick mich
      </button>
    </div>
  );
}


