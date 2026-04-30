import FaceSeekWidget from "./FaceSeekWidget.jsx";

const REF = import.meta.env.VITE_FACESEEK_REF || "YOURCODE";

export default function App() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem", font: "16px/1.6 system-ui" }}>
      <h1>Where do my photos show up?</h1>
      <p>A self-audit page: search with your own photo and see what is public.</p>
      <FaceSeekWidget kind="face" refCode={REF} />
      <FaceSeekWidget kind="ai" refCode={REF} />
      <p><small>Only search for yourself.</small></p>
    </main>
  );
}
