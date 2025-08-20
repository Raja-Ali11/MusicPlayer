import { createContext, useState } from "react";

export const PlaylistContext = createContext();

export const PlaylistProvider = ({ children }) => {
  const [categories, setCategories] = useState(["Pop", "Rock", "Jazz", "All"]);
  const [songs, setSongs] = useState([]);
  const [currentSong, setCurrentSong] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const addSong = (song) => {
    setSongs(prev => [...prev, song]);
  };

  return (
    <PlaylistContext.Provider value={{
      categories,
      songs,
      addSong,
      currentSong,
      setCurrentSong,
      modalOpen,
      setModalOpen
    }}>
      {children}
    </PlaylistContext.Provider>
  );
};
