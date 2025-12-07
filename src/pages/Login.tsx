import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAuthUrl, getTokenFromCallback, setToken, getToken } from '../services/spotify';
import Loading from '../components/Loading';

const Login = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handleCallback = async () => {
      if (window.location.search.includes('code=')) {
        setLoading(true);
        try {
          const token = await getTokenFromCallback();
          if (token) {
            setToken(token);
            window.history.replaceState({}, document.title, '/callback');
            navigate('/playlists');
          }
        } catch (error) {
          alert('Authentication failed. Please try again.');
        } finally {
          setLoading(false);
        }
      } else if (getToken()) {
        navigate('/playlists');
      }
    };

    handleCallback();
  }, [navigate]);

  const handleLogin = async () => {
    setLoading(true);
    const authUrl = await getAuthUrl();
    window.location.href = authUrl;
  };

  if (loading) {
    return <Loading message="Authenticating with Spotify..." />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-400 via-blue-500 to-purple-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-12 max-w-md w-full text-center">
        <div className="text-6xl mb-6">🎵</div>
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Mood Playlist</h1>
        <p className="text-gray-600 mb-8">
          Create personalized playlists based on your mood using Spotify
        </p>
        <button
          onClick={handleLogin}
          className="bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-full text-lg transition transform hover:scale-105 shadow-lg"
        >
          Login with Spotify
        </button>
      </div>
    </div>
  );
};

export default Login;