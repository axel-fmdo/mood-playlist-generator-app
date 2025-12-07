// Función para generar un string aleatorio
const generateRandomString = (length: number) => {
  const possible = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const values = crypto.getRandomValues(new Uint8Array(length));
  return values.reduce((acc, x) => acc + possible[x % possible.length], '');
};

// Función para crear el code challenge
const sha256 = async (plain: string) => {
  const encoder = new TextEncoder();
  const data = encoder.encode(plain);
  return window.crypto.subtle.digest('SHA-256', data);
};

const base64encode = (input: ArrayBuffer) => {
  return btoa(String.fromCharCode(...new Uint8Array(input)))
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
};

const CLIENT_ID = import.meta.env.VITE_SPOTIFY_CLIENT_ID;
const REDIRECT_URI = import.meta.env.VITE_REDIRECT_URI;
const SCOPES = [
  'user-read-private',
  'user-read-email',
  'playlist-read-private',
  'playlist-modify-public',
  'playlist-modify-private'
].join(' ');

export const getAuthUrl = async () => {
  const codeVerifier = generateRandomString(64);
  const hashed = await sha256(codeVerifier);
  const codeChallenge = base64encode(hashed);

  // Guardar el code verifier para usarlo después
  window.localStorage.setItem('code_verifier', codeVerifier);

  const params = new URLSearchParams({
    client_id: CLIENT_ID,
    response_type: 'code',
    redirect_uri: REDIRECT_URI,
    scope: SCOPES,
    code_challenge_method: 'S256',
    code_challenge: codeChallenge,
  });

  return `https://accounts.spotify.com/authorize?${params.toString()}`;
};

export const getTokenFromCallback = async () => {
  const params = new URLSearchParams(window.location.search);
  const code = params.get('code');

  if (!code) return null;

  const codeVerifier = localStorage.getItem('code_verifier');

  const response = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      client_id: CLIENT_ID,
      grant_type: 'authorization_code',
      code,
      redirect_uri: REDIRECT_URI,
      code_verifier: codeVerifier!,
    }),
  });

  const data = await response.json();
  return data.access_token;
};

export const setToken = (token: string) => {
  localStorage.setItem('spotify_token', token);
};

export const getToken = () => {
  return localStorage.getItem('spotify_token');
};

export const removeToken = () => {
  localStorage.removeItem('spotify_token');
  localStorage.removeItem('code_verifier');
};

// API call helper
const spotifyApi = async (endpoint: string, options: RequestInit = {}) => {
  const token = getToken();
  const response = await fetch(`https://api.spotify.com/v1${endpoint}`, {
    ...options,
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`Spotify API Error: ${response.statusText}`);
  }

  return response.json();
};

export const getUserPlaylists = async (limit = 50, offset = 0) => {
  return spotifyApi(`/me/playlists?limit=${limit}&offset=${offset}`);
};

export const getPlaylistTracks = async (playlistId: string, limit = 100, offset = 0) => {
  return spotifyApi(`/playlists/${playlistId}/tracks?limit=${limit}&offset=${offset}`);
};

export const searchTracks = async (query: string) => {
  return spotifyApi(`/search?q=${encodeURIComponent(query)}&type=track&limit=20`);
};

export const createPlaylist = async (name: string, description: string) => {
  const user = await spotifyApi('/me');
  return spotifyApi(`/users/${user.id}/playlists`, {
    method: 'POST',
    body: JSON.stringify({ name, description, public: false }),
  });
};

export const addTrackToPlaylist = async (playlistId: string, trackUri: string) => {
  return spotifyApi(`/playlists/${playlistId}/tracks`, {
    method: 'POST',
    body: JSON.stringify({ uris: [trackUri] }),
  });
};

export const removeTrackFromPlaylist = async (playlistId: string, trackUri: string) => {
  return spotifyApi(`/playlists/${playlistId}/tracks`, {
    method: 'DELETE',
    body: JSON.stringify({ tracks: [{ uri: trackUri }] }),
  });
};

export const deletePlaylist = async (playlistId: string) => {
  return spotifyApi(`/playlists/${playlistId}/followers`, {
    method: 'DELETE',
  });
};

export const searchSpecificTrack = async (songName: string, artistName: string) => {
  const query = `track:${songName} artist:${artistName}`;
  const data = await spotifyApi(`/search?q=${encodeURIComponent(query)}&type=track&limit=1`);
  return data.tracks.items[0] || null;
};