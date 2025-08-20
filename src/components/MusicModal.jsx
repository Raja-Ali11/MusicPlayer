import { useContext } from "react";
import { PlaylistContext } from "../context/PlaylistContext";

export default function MusicModal() {
  const { currentSong, modalOpen, setModalOpen } = useContext(PlaylistContext);

  if (!modalOpen || !currentSong) return null;

  return (
    <>
      <div
        className="modal-backdrop"
        onClick={() => setModalOpen(false)}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: "rgba(0,0,0,0.7)",
          zIndex: 10
        }}
      ></div>
      <div
        className="music-modal"
        style={{
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          background: "#1e1e1e",
          padding: "30px",
          borderRadius: "15px",
          zIndex: 20,
          textAlign: "center"
        }}
      >
        <h2 style={{ color: "#00ffd5" }}>{currentSong.title}</h2>
        <h3 style={{ color: "#fff" }}>{currentSong.artist}</h3>
        <audio controls autoPlay key={currentSong.src} style={{ marginTop: "20px" }}>
          <source src={currentSong.src} type="audio/mpeg" />
          Your browser does not support the audio element.
        </audio>
      </div>
    </>
  );
}
