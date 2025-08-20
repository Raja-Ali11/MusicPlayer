import React from "react";

function Sidebar({ setCategory }) {
  return (
    <div className="sidebar">
      <h2>🎵 Dashboard</h2>
      <ul>
        <li onClick={() => setCategory("Home")}>Home</li>
        <li onClick={() => setCategory("Search")}>Search</li>
        <li onClick={() => setCategory("Playlist")}>Playlist</li>
      </ul>
    </div>
  );
}
export default Sidebar
