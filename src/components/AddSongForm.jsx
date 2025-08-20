import { useState, useContext } from "react";
import { PlaylistContext } from "../context/PlaylistContext";

export default function AddSongForm() {
  const { addSong, categories } = useContext(PlaylistContext);
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [category, setCategory] = useState(categories[0]);
  const [file, setFile] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !artist || !file) return alert("All fields are required!");
    
    const newSong = {
      title,
      artist,
      category,
      src: URL.createObjectURL(file)
    };

    addSong(newSong);

    // Reset form
    setTitle("");
    setArtist("");
    setFile(null);
    setCategory(categories[0]);
  };

  return (
    <div className="add-song-box">
      <h2>Add New Music 🎵</h2>
      <form onSubmit={handleSubmit} className="add-song-form">
        <input
          type="text"
          placeholder="Song Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Artist Name"
          value={artist}
          onChange={e => setArtist(e.target.value)}
        />
        <select value={category} onChange={e => setCategory(e.target.value)}>
          {categories.map(cat => <option key={cat}>{cat}</option>)}
        </select>
        <input
          type="file"
          accept="audio/*"
          onChange={e => setFile(e.target.files[0])}
        />
        <button type="submit">Add Song</button>
      </form>
    </div>
  );
}
