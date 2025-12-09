import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Loading from '../components/Loading';
import SearchBar from '../components/SearchBar';
import { getUserPlaylists } from '../services/spotify';
import type { SpotifyPlaylist } from '../types/spotify';

const Playlists = () => {
  const [playlists, setPlaylists] = useState<SpotifyPlaylist[]>([]);
  const [filteredPlaylists, setFilteredPlaylists] = useState<SpotifyPlaylist[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPlaylists = async () => {
      try {
        const data = await getUserPlaylists();
        setPlaylists(data.items);
        setFilteredPlaylists(data.items);
      } catch (err) {
        setError('Failed to load playlists. Please try logging in again.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPlaylists();
  }, []);

  const handleSearch = (query: string) => {
    if (!query.trim()) {
      setFilteredPlaylists(playlists);
      return;
    }
    const filtered = playlists.filter((playlist) =>
      playlist.name.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredPlaylists(filtered);
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <Loading message="Loading your playlists..." />
      </>
    );
  }

  if (error) {
    return (
      <>
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-100 py-8">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-6 text-gray-800">My Playlists</h2>
          
          <SearchBar onSearch={handleSearch} placeholder="Search playlists..." />

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {filteredPlaylists.map((playlist) => (
              <Link
                key={playlist.id}
                to={`/playlist/${playlist.id}`}
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition overflow-hidden group"
              >
                <div className="aspect-square relative overflow-hidden">
                  <img
                    src={playlist.images?.[0]?.url ?? 'https://via.placeholder.com/300'}
                    alt={playlist.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                </div>
                <div className="p-3 bg-white">
                  <h3 className="font-bold text-sm mb-1 text-gray-800 truncate">
                    {playlist.name}
                  </h3>
                  <p className="text-xs text-gray-600">{playlist.tracks.total} tracks</p>
                </div>
              </Link>
            ))}
          </div>

          {filteredPlaylists.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No playlists found</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Playlists;