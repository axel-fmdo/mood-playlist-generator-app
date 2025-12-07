import { Link, useNavigate } from 'react-router-dom';
import { removeToken } from '../services/spotify';

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    removeToken();
    navigate('/');
  };

  return (
    <nav className="bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg">
      <div className="w-full px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-wrap justify-between items-center gap-4">
          <h1 className="text-2xl font-bold">🎵 Mood Playlist</h1>
          <div className="flex flex-wrap gap-3 sm:gap-4">
            <Link
              to="/playlists"
              className="hover:text-green-200 transition px-3 py-1 rounded hover:bg-green-700"
            >
              My Playlists
            </Link>
            <Link
              to="/create"
              className="hover:text-green-200 transition px-3 py-1 rounded hover:bg-green-700"
            >
              Create Playlist
            </Link>
            <button
              onClick={handleLogout}
              className="bg-white text-green-600 px-4 py-1 rounded-lg hover:bg-green-50 transition font-semibold"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;