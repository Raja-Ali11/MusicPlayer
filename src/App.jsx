import { PlaylistProvider } from "./context/PlaylistContext";
import Sidebar from "./components/Sidebar";
import SongList from "./components/SongList";
import AddSongForm from "./components/AddSongForm";
import MusicModal from "./components/MusicModal";
import "./index.css";

export default function App() {
  return (
    <PlaylistProvider>
      <div className="app-container" style={{ display: "flex", height: "100vh" }}>
        {/* Left Sidebar */}
        <Sidebar />

        {/* Main content */}
        <div className="main-content" style={{ flex: 1, display: "flex", flexDirection: "row", padding: "20px" }}>
          {/* Add song form on top */}
          <AddSongForm />

          {/* Songs box with scroll */}
          <div
            className="songs-box"
          >
            <SongList />
          </div>
        </div>

        {/* Music modal */}
        <MusicModal />
      </div>
    </PlaylistProvider>
  );
}
