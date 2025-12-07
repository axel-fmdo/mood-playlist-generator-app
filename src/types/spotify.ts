export interface SpotifyPlaylist {
  id: string;
  name: string;
  images: { url: string }[];
  tracks: { total: number };
}

export interface SpotifyTrack {
  id: string;
  name: string;
  artists: { name: string }[];
  album: {
    name: string;
    images: { url: string }[];
  };
  uri: string;
}

export interface PlaylistTrack {
  track: SpotifyTrack;
}

export interface SongRecommendation {
  songName: string;
  artistName: string;
  reason?: string;
}