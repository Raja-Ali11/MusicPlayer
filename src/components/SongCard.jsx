import { useContext } from "react";
import { PlaylistContext } from "../context/PlaylistContext";

export default function SongCard({ song }) {
  const { setCurrentSong, setModalOpen } = useContext(PlaylistContext);

  return (
    <div
      className="song-card"
      onClick={() => {
        setCurrentSong(song);
        setModalOpen(true);
      }}
    >
      <div>{song.title}</div>
      <div>{song.artist}</div>
    </div>
  );
}
