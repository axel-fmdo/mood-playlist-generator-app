# 🎵 Mood Playlist App

A modern web application that creates personalized Spotify playlists based on your mood. Built with React, TypeScript, and Tailwind CSS.

![Mood Playlist App](https://img.shields.io/badge/React-18.x-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-38bdf8)

## ✨ Features

- 🔐 **Spotify OAuth Authentication** - Secure login with PKCE flow
- 🎭 **Mood-Based Playlists** - Create playlists based on your current mood
- 🔍 **Smart Search** - Search through your playlists and songs
- 📄 **Pagination** - Navigate through large collections easily
- ➕ **Add Songs** - Browse recommendations and add them to your playlist
- 🗑️ **Remove Songs** - Manage your playlists with confirmation modals
- 📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- 🎨 **Modern UI** - Beautiful gradient designs and smooth animations
- 🚫 **Duplicate Prevention** - Can't add the same song twice
- 🧹 **Auto Cleanup** - Automatically deletes empty playlists

## 📸 Screenshots

### Home Screen
![Home](screenshots/home.png)

### Create Playlist
![Create](screenshots/create-playlist.png)

### Playlist View
![View](screenshots/view-playlist.png)

## 🛠️ Tech Stack

- **Frontend Framework:** React 18 with TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Routing:** React Router DOM
- **API:** Spotify Web API
- **Authentication:** OAuth 2.0 with PKCE

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v16 or higher)
- [npm](https://www.npmjs.com/) (comes with Node.js)
- [Homebrew](https://brew.sh/) (for macOS users)
- A [Spotify Account](https://www.spotify.com/)
- A [Spotify Developer Account](https://developer.spotify.com/dashboard)

## 🔧 Installation

### 1. Clone the repository
```bash
git clone https://github.com/axel-fmdo/mood-playlist-generator-app.git
cd mood-playlist-app
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up Spotify Developer App

1. Go to [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
2. Click **"Create app"**
3. Fill in the details:
   - **App name:** Mood Playlist App
   - **App description:** A mood-based playlist creator
   - **Redirect URI:** `http://127.0.0.1:5173/callback`
   - **Web API:** Check this option
4. Click **"Save"**
5. Copy your **Client ID**

### 4. Configure environment variables

Create a `.env` file in the root directory:
```bash
VITE_SPOTIFY_CLIENT_ID=your_spotify_client_id_here
VITE_REDIRECT_URI=http://127.0.0.1:5173/callback
```

Replace `your_spotify_client_id_here` with your actual Spotify Client ID.

### 5. Run the development server
```bash
npm run dev
```

Open your browser and navigate to `http://127.0.0.1:5173`

## 📁 Project Structure
```
mood-playlist-app/
├── public/
├── src/
│   ├── components/
│   │   ├── ConfirmModal.tsx
│   │   ├── Loading.tsx
│   │   ├── Navbar.tsx
│   │   ├── Pagination.tsx
│   │   ├── PrivateRoute.tsx
│   │   ├── SearchBar.tsx
│   │   └── Toast.tsx
│   ├── pages/
│   │   ├── CreatePlaylist.tsx
│   │   ├── Login.tsx
│   │   ├── PlaylistDetails.tsx
│   │   └── Playlists.tsx
│   ├── services/
│   │   └── spotify.ts
│   ├── types/
│   │   └── spotify.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── .env.example
├── .gitignore
├── package.json
├── README.md
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## 🎯 Usage

### 1. Login
Click **"Login with Spotify"** to authenticate with your Spotify account.

### 2. View Playlists
Browse all your existing Spotify playlists with search functionality.

### 3. Create a Mood Playlist
- Click **"Create Playlist"** in the navigation
- Enter your current mood (e.g., "happy", "sad", "energetic")
- Click **"Create Playlist & Find Songs"**
- Browse the recommended songs
- Click **"Add"** to add songs to your new playlist
- Click **"Done"** when finished

### 4. Manage Playlists
- Click on any playlist to view all songs
- Use the search bar to find specific songs
- Click **"Remove"** to delete songs (with confirmation)
- Navigate through pages if you have many songs

## 🔑 Available Scripts
```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 🌐 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com/)
3. Click **"Import Project"**
4. Select your repository
5. Add environment variables:
   - `VITE_SPOTIFY_CLIENT_ID`
   - `VITE_REDIRECT_URI` (update to your production URL)
6. Update your Spotify app's Redirect URI to include your Vercel URL
7. Click **"Deploy"**

### Deploy to Netlify

1. Push your code to GitHub
2. Go to [Netlify](https://www.netlify.com/)
3. Click **"Add new site"** → **"Import an existing project"**
4. Select your repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Add environment variables in **Site settings** → **Environment variables**
7. Update Spotify Redirect URI
8. Deploy!

## 🔒 Security Notes

- Never commit your `.env` file
- The `.env` file is included in `.gitignore`
- For production, consider using a backend to protect API keys
- Set up usage limits on your Spotify Developer Dashboard

## 🐛 Troubleshooting

### "Invalid Client" Error
- Verify your Client ID in `.env` matches your Spotify app
- Ensure Redirect URI in Spotify app matches exactly: `http://127.0.0.1:5173/callback`

### "CORS Error"
- Make sure you're accessing the app via `http://127.0.0.1:5173` not `localhost:5173`

### Token Expired
- Simply logout and login again to refresh your token

### Empty Playlists Being Created
- This has been fixed! Empty playlists are now automatically deleted

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add some amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Axel Flores**
- GitHub: @axel-fmdo (https://github.com/axel-fmdo)
- LinkedIn: Axel Flores (www.linkedin.com/in/axel-fmdo)

## 🙏 Acknowledgments

- [Spotify Web API](https://developer.spotify.com/documentation/web-api) for the amazing API
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [React](https://react.dev/) for the UI library
- [Vite](https://vitejs.dev/) for the blazing fast build tool

## 📚 Resources

- [Spotify API Documentation](https://developer.spotify.com/documentation/web-api)
- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

---

Made with ❤️ and 🎵