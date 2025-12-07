import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Loading from '../components/Loading';
import Toast from '../components/Toast';
import Pagination from '../components/Pagination';
import SearchBar from '../components/SearchBar';
import { searchTracks, createPlaylist, addTrackToPlaylist, deletePlaylist } from '../services/spotify';
import type { SpotifyTrack } from '../types/spotify';

const CreatePlaylist = () => {
  const navigate = useNavigate();
  const [mood, setMood] = useState('');
  const [playlistCreated, setPlaylistCreated] = useState(false);
  const [currentPlaylistId, setCurrentPlaylistId] = useState('');
  const [allTracks, setAllTracks] = useState<SpotifyTrack[]>([]);
  const [filteredTracks, setFilteredTracks] = useState<SpotifyTrack[]>([]);
  const [addedTrackIds, setAddedTrackIds] = useState<Set<string>>(new Set()); // Nuevo: rastrear canciones agregadas
  const [loading, setLoading] = useState(false);
  const [searchPerformed, setSearchPerformed] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [toast, setToast] = useState<{
    isVisible: boolean;
    message: string;
    type: 'success' | 'error' | 'info';
  }>({ isVisible: false, message: '', type: 'info' });

  const itemsPerPage = 10;

  const showToast = (message: string, type: 'success' | 'error' | 'info') => {
    setToast({ isVisible: true, message, type });
  };

  const handleSearchByMood = async () => {
    if (!mood.trim()) return;

    setLoading(true);
    let createdPlaylistId = '';
    
    try {
      // Paso 1: Crear playlist
      const playlist = await createPlaylist(
        `${mood} Mood Playlist`,
        `A playlist based on ${mood} mood`
      );
      createdPlaylistId = playlist.id;
      setCurrentPlaylistId(createdPlaylistId);
      setPlaylistCreated(true);

      // Paso 2: Buscar canciones
      const moodKeywords = `${mood} vibe energy`;
      const data = await searchTracks(moodKeywords);
      
      // Validación: si no hay canciones, eliminar la playlist
      if (!data.tracks.items || data.tracks.items.length === 0) {
        await deletePlaylist(createdPlaylistId);
        showToast('No songs found for this mood. Please try a different mood.', 'error');
        setPlaylistCreated(false);
        setCurrentPlaylistId('');
        return;
      }

      setAllTracks(data.tracks.items);
      setFilteredTracks(data.tracks.items);
      setSearchPerformed(true);
      setAddedTrackIds(new Set()); // Limpiar el set de canciones agregadas
      showToast('Playlist created successfully!', 'success');
      
    } catch (err) {
      // Si algo falla y se creó la playlist, eliminarla
      if (createdPlaylistId) {
        try {
          await deletePlaylist(createdPlaylistId);
        } catch (deleteErr) {
          console.error('Error deleting playlist:', deleteErr);
        }
      }
      showToast('Failed to create playlist. Please try again.', 'error');
      setPlaylistCreated(false);
      setCurrentPlaylistId('');
    } finally {
      setLoading(false);
    }
  };

  const handleAddTrack = async (track: SpotifyTrack) => {
    // Validación: verificar si la canción ya fue agregada
    if (addedTrackIds.has(track.id)) {
      showToast(`"${track.name}" is already in your playlist!`, 'info');
      return;
    }

    try {
      await addTrackToPlaylist(currentPlaylistId, track.uri);
      
      // Agregar el ID al set de canciones agregadas
      setAddedTrackIds(prev => new Set(prev).add(track.id));
      
      showToast(`Added "${track.name}" to your playlist!`, 'success');
    } catch (err) {
      showToast('Failed to add track', 'error');
    }
  };

  const handleSearch = (query: string) => {
    if (!query.trim()) {
      setFilteredTracks(allTracks);
      setCurrentPage(1);
      return;
    }
    const filtered = allTracks.filter((track) =>
      track.name.toLowerCase().includes(query.toLowerCase()) ||
      track.artists.some((artist) =>
        artist.name.toLowerCase().includes(query.toLowerCase())
      )
    );
    setFilteredTracks(filtered);
    setCurrentPage(1);
  };

  const totalPages = Math.ceil(filteredTracks.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentTracks = filteredTracks.slice(startIndex, startIndex + itemsPerPage);

  if (loading) {
    return (
      <>
        <Navbar />
        <Loading message="Creating your playlist and finding songs..." />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-100 py-8">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          {!searchPerformed ? (
            <div className="max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">
                What's your mood? 😊
              </h2>
              <div className="bg-white rounded-lg shadow-lg p-8">
                <input
                  type="text"
                  value={mood}
                  onChange={(e) => setMood(e.target.value)}
                  placeholder="e.g., happy, sad, energetic, relaxed..."
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-lg"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') handleSearchByMood();
                  }}
                />
                <button
                  onClick={handleSearchByMood}
                  disabled={!mood.trim()}
                  className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  Create Playlist & Find Songs
                </button>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold text-gray-800">
                  Songs for your {mood} mood 🎵
                </h2>
                <button
                  onClick={() => navigate('/playlists')}
                  className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg transition flex items-center gap-2"
                >
                  ✓ Done
                </button>
              </div>

              {playlistCreated && (
                <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded mb-6">
                  <p className="font-semibold">✅ Playlist created successfully!</p>
                  <p className="text-sm">
                    {addedTrackIds.size > 0 
                      ? `${addedTrackIds.size} song${addedTrackIds.size !== 1 ? 's' : ''} added so far. Keep adding more!`
                      : 'Add songs below to complete your playlist.'}
                  </p>
                </div>
              )}

              <SearchBar onSearch={handleSearch} placeholder="Search songs..." />

              <div className="bg-white rounded-lg shadow-md p-4 mb-4">
                <p className="text-gray-600">
                  Showing {startIndex + 1}-{Math.min(startIndex + itemsPerPage, filteredTracks.length)} of {filteredTracks.length} songs
                </p>
              </div>

              <div className="space-y-2">
                {currentTracks.map((track) => {
                  const isAdded = addedTrackIds.has(track.id);
                  
                  return (
                    <div
                      key={track.id}
                      className={`bg-white rounded-lg shadow-sm p-4 flex items-center justify-between transition ${
                        isAdded ? 'opacity-60' : 'hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center gap-4 flex-1 min-w-0">
                        <img
                          src={track.album.images[0]?.url}
                          alt={track.album.name}
                          className="w-14 h-14 rounded flex-shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <h3 className="font-bold text-gray-800 truncate">
                            {track.name}
                            {isAdded && <span className="ml-2 text-green-600 text-sm">✓ Added</span>}
                          </h3>
                          <p className="text-sm text-gray-600 truncate">
                            {track.artists.map((a) => a.name).join(', ')}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleAddTrack(track)}
                        disabled={isAdded}
                        className={`font-bold py-2 px-4 rounded-lg transition flex-shrink-0 ml-4 ${
                          isAdded
                            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            : 'bg-green-600 hover:bg-green-700 text-white'
                        }`}
                      >
                        {isAdded ? 'Added' : 'Add'}
                      </button>
                    </div>
                  );
                })}
              </div>

              {filteredTracks.length === 0 && (
                <div className="bg-white rounded-lg shadow-md p-12 text-center">
                  <p className="text-gray-600 text-lg">No songs found</p>
                </div>
              )}

              {totalPages > 1 && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              )}
            </div>
          )}
        </div>
      </div>

      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={() => setToast({ ...toast, isVisible: false })}
      />
    </>
  );
};

export default CreatePlaylist;