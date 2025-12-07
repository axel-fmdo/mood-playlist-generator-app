import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Loading from '../components/Loading';
import ConfirmModal from '../components/ConfirmModal';
import Toast from '../components/Toast';
import Pagination from '../components/Pagination';
import SearchBar from '../components/SearchBar';
import { getPlaylistTracks, removeTrackFromPlaylist } from '../services/spotify';
import type { PlaylistTrack } from '../types/spotify';

const PlaylistDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [allTracks, setAllTracks] = useState<PlaylistTrack[]>([]);
  const [filteredTracks, setFilteredTracks] = useState<PlaylistTrack[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    trackUri: string;
    trackName: string;
  }>({ isOpen: false, trackUri: '', trackName: '' });
  const [toast, setToast] = useState<{
    isVisible: boolean;
    message: string;
    type: 'success' | 'error' | 'info';
  }>({ isVisible: false, message: '', type: 'info' });

  const itemsPerPage = 20;

  const fetchAllTracks = async () => {
    if (!id) return;
    setLoading(true);
    try {
      let offset = 0;
      const limit = 100;
      let fetchedTracks: PlaylistTrack[] = [];
      let hasMore = true;

      while (hasMore) {
        const data = await getPlaylistTracks(id, limit, offset);
        fetchedTracks = [...fetchedTracks, ...data.items];
        hasMore = data.next !== null;
        offset += limit;
      }

      setAllTracks(fetchedTracks);
      setFilteredTracks(fetchedTracks);
    } catch (err) {
      showToast('Failed to load tracks', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllTracks();
  }, [id]);

  const showToast = (message: string, type: 'success' | 'error' | 'info') => {
    setToast({ isVisible: true, message, type });
  };

  const handleRemoveClick = (trackUri: string, trackName: string) => {
    setConfirmModal({ isOpen: true, trackUri, trackName });
  };

  const handleConfirmRemove = async () => {
    if (!id) return;
    const { trackUri } = confirmModal;
    
    try {
      await removeTrackFromPlaylist(id, trackUri);
      const updatedTracks = allTracks.filter((t) => t.track.uri !== trackUri);
      setAllTracks(updatedTracks);
      setFilteredTracks(updatedTracks.filter((t) =>
        filteredTracks.some((ft) => ft.track.uri === t.track.uri)
      ));
      showToast('Track removed successfully!', 'success');
    } catch (err) {
      showToast('Failed to remove track', 'error');
    } finally {
      setConfirmModal({ isOpen: false, trackUri: '', trackName: '' });
    }
  };

  const handleSearch = (query: string) => {
    if (!query.trim()) {
      setFilteredTracks(allTracks);
      setCurrentPage(1);
      return;
    }
    const filtered = allTracks.filter((item) =>
      item.track.name.toLowerCase().includes(query.toLowerCase()) ||
      item.track.artists.some((artist) =>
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
        <Loading message="Loading playlist tracks..." />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-100 py-8">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-gray-800">Playlist Tracks</h2>
            <button
              onClick={() => navigate('/playlists')}
              className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-lg transition flex items-center gap-2"
            >
              ← Back to Playlists
            </button>
          </div>

          <SearchBar onSearch={handleSearch} placeholder="Search tracks..." />

          <div className="bg-white rounded-lg shadow-md p-4 mb-4">
            <p className="text-gray-600">
              Showing {startIndex + 1}-{Math.min(startIndex + itemsPerPage, filteredTracks.length)} of {filteredTracks.length} tracks
            </p>
          </div>

          <div className="space-y-2">
            {currentTracks.map((item, index) => (
              <div
                key={`${item.track.id}-${index}`}
                className="bg-white hover:bg-gray-50 rounded-lg shadow-sm p-4 flex items-center justify-between transition"
              >
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <img
                    src={item.track.album.images[0]?.url}
                    alt={item.track.album.name}
                    className="w-14 h-14 rounded flex-shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-gray-800 truncate">{item.track.name}</h3>
                    <p className="text-sm text-gray-600 truncate">
                      {item.track.artists.map((a) => a.name).join(', ')}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleRemoveClick(item.track.uri, item.track.name)}
                  className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition flex-shrink-0 ml-4"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          {filteredTracks.length === 0 && (
            <div className="bg-white rounded-lg shadow-md p-12 text-center">
              <p className="text-gray-600 text-lg">No tracks found</p>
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
      </div>

      <ConfirmModal
        isOpen={confirmModal.isOpen}
        title="Remove Track"
        message={`Are you sure you want to remove "${confirmModal.trackName}" from this playlist?`}
        onConfirm={handleConfirmRemove}
        onCancel={() => setConfirmModal({ isOpen: false, trackUri: '', trackName: '' })}
        confirmText="Remove"
        cancelText="Cancel"
      />

      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={() => setToast({ ...toast, isVisible: false })}
      />
    </>
  );
};

export default PlaylistDetails;