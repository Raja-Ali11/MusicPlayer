import { useContext, useState } from "react";
import { PlaylistContext } from "../context/PlaylistContext";
import SongCard from "./SongCard";

export default function SongList() {
  const { songs, categories } = useContext(PlaylistContext);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredSongs = selectedCategory === "All"
    ? songs
    : songs.filter(song => song.category === selectedCategory);

  return (
    <div className="song-list">
      <div className="categories">
        {categories.map(cat => (
          <button key={cat} onClick={() => setSelectedCategory(cat)}>
            {cat}
          </button>
        ))}
      </div>

      <div className="songs-grid">
        {filteredSongs.map((song, index) => (
          <SongCard key={index} song={song} />
        ))}
      </div>
    </div>
  );
}
