// Music Player JavaScript

class MusicPlayer {
    constructor() {
        this.audio = document.getElementById('audioPlayer');
        this.currentSongIndex = 0;
        this.isPlaying = false;
        this.isShuffled = false;
        this.repeatMode = 'off'; // 'off', 'one', 'all'
        this.volume = 0.75;
        this.isMuted = false;
        
        // Sample playlist with working audio files and preset durations
        this.playlist = [
            {
                id: '1',
                title: 'Midnight Dreams',
                artist: 'Aurora Synthwave',
                album: 'Neon Nights • 2024',
                duration: 180, // 3 minutes
                src: 'https://commondatastorage.googleapis.com/codeskulptor-demos/DDR_assets/Kangaroo_MusiQue_-_The_Neverwritten_Role_Playing_Game.mp3',
                artwork: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400'
            },
            {
                id: '2',
                title: 'Electric Pulse',
                artist: 'Cyber Beats',
                album: 'Digital Dreams • 2023',
                duration: 165, // 2:45
                src: 'https://commondatastorage.googleapis.com/codeskulptor-assets/Epoq-Lepidoptera.ogg',
                artwork: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400'
            },
            {
                id: '3',
                title: 'Neon Highway',
                artist: 'RetroWave',
                album: 'Synthwave Collection • 2024',
                duration: 252, // 4:12
                src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
                artwork: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400'
            },
            {
                id: '4',
                title: 'Cosmic Drift',
                artist: 'Space Ambient',
                album: 'Stellar Journey • 2024',
                duration: 328, // 5:28
                src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
                artwork: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400'
            },
            {
                id: '5',
                title: 'Digital Love',
                artist: 'Electronic Dreams',
                album: 'Future Sounds • 2023',
                duration: 195, // 3:15
                src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
                artwork: 'https://plus.unsplash.com/premium_photo-1719282201653-7b3ef014a173?q=80&w=1074&auto=format&fit=crop&w=400&h=400'
            }
        ];
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.loadCurrentSong();
        this.renderPlaylist();
        this.updateVolumeDisplay();
        
        // Set initial volume
        this.audio.volume = this.volume;
    }
    
    setupEventListeners() {
        // Audio events
        this.audio.addEventListener('loadedmetadata', () => this.updateDuration());
        this.audio.addEventListener('timeupdate', () => this.updateProgress());
        this.audio.addEventListener('ended', () => this.handleSongEnd());
        
        // Control buttons
        document.getElementById('playBtn').addEventListener('click', () => this.togglePlayPause());
        document.getElementById('mobilePlayBtn').addEventListener('click', () => this.togglePlayPause());
        document.getElementById('nextBtn').addEventListener('click', () => this.nextTrack());
        document.getElementById('mobileNextBtn').addEventListener('click', () => this.nextTrack());
        document.getElementById('prevBtn').addEventListener('click', () => this.previousTrack());
        document.getElementById('mobilePrevBtn').addEventListener('click', () => this.previousTrack());
        document.getElementById('shuffleBtn').addEventListener('click', () => this.toggleShuffle());
        document.getElementById('repeatBtn').addEventListener('click', () => this.toggleRepeat());
        document.getElementById('muteBtn').addEventListener('click', () => this.toggleMute());
        
        // Progress bar
        document.getElementById('progressBar').addEventListener('click', (e) => this.seekTo(e));
        
        // Volume bar
        document.getElementById('volumeBar').addEventListener('click', (e) => this.setVolume(e));
    }
    
    loadCurrentSong() {
        const song = this.playlist[this.currentSongIndex];
        if (!song) return;
        
        // Update audio source
        this.audio.src = song.src;
        
        // Update UI
        this.updateSongInfo(song);
        this.updatePlaylistHighlight();
        
        // Show preset duration immediately
        if (song.duration) {
            document.getElementById('totalTime').textContent = this.formatTime(song.duration);
        }
    }
    
    updateSongInfo(song) {
        // Main player
        document.getElementById('albumArt').src = song.artwork;
        document.getElementById('songTitle').textContent = song.title;
        document.getElementById('songArtist').textContent = song.artist;
        document.getElementById('songAlbum').textContent = song.album;
        
        // Mobile player
        document.getElementById('mobileAlbumArt').src = song.artwork;
        document.getElementById('mobileSongTitle').textContent = song.title;
        document.getElementById('mobileSongArtist').textContent = song.artist;
    }
    
    updateDuration() {
        const currentSong = this.playlist[this.currentSongIndex];
        let duration = this.audio.duration;
        
        // If audio duration is not available, use preset duration
        if (isNaN(duration) && currentSong && currentSong.duration) {
            duration = currentSong.duration;
        }
        
        document.getElementById('totalTime').textContent = this.formatTime(duration);
        
        // Update the current song's duration in playlist if we got a real duration
        if (currentSong && !isNaN(this.audio.duration) && this.audio.duration > 0) {
            currentSong.duration = this.audio.duration;
            this.renderPlaylist(); // Re-render to show correct duration
        }
    }
    
    updateProgress() {
        const currentSong = this.playlist[this.currentSongIndex];
        let duration = this.audio.duration;
        
        // Use preset duration if audio duration is not available
        if (isNaN(duration) && currentSong && currentSong.duration) {
            duration = currentSong.duration;
        }
        
        const progress = duration > 0 ? (this.audio.currentTime / duration) * 100 : 0;
        document.getElementById('progressFill').style.width = `${progress}%`;
        document.getElementById('currentTime').textContent = this.formatTime(this.audio.currentTime);
    }
    
    updateVolumeDisplay() {
        const volumePercentage = this.isMuted ? 0 : this.volume * 100;
        document.getElementById('volumeFill').style.width = `${volumePercentage}%`;
        
        // Update volume icon
        const volumeIcon = document.getElementById('volumeIcon');
        if (this.isMuted || this.volume === 0) {
            volumeIcon.textContent = '🔇';
        } else {
            volumeIcon.textContent = '🔊';
        }
    }
    
    renderPlaylist() {
        const container = document.getElementById('playlistContainer');
        container.innerHTML = '';
        
        this.playlist.forEach((song, index) => {
            const item = document.createElement('div');
            item.className = `playlist-item ${index === this.currentSongIndex ? 'active' : ''}`;
            const duration = song.duration ? this.formatTime(song.duration) : '--:--';
            item.innerHTML = `
                <img src="${song.artwork}" alt="${song.title}">
                <div class="playlist-item-details">
                    <div class="playlist-item-title">${song.title}</div>
                    <div class="playlist-item-artist">${song.artist}</div>
                </div>
                <div class="playlist-item-duration">${duration}</div>
            `;
            
            item.addEventListener('click', () => this.selectSong(index));
            container.appendChild(item);
        });
    }
    
    updatePlaylistHighlight() {
        const items = document.querySelectorAll('.playlist-item');
        items.forEach((item, index) => {
            item.classList.toggle('active', index === this.currentSongIndex);
        });
    }
    
    togglePlayPause() {
        if (this.isPlaying) {
            this.audio.pause();
            this.isPlaying = false;
            document.getElementById('playIcon').textContent = '▶';
            document.getElementById('mobilePlayIcon').textContent = '▶';
        } else {
            this.audio.play().catch(console.error);
            this.isPlaying = true;
            document.getElementById('playIcon').textContent = '⏸';
            document.getElementById('mobilePlayIcon').textContent = '⏸';
        }
    }
    
    nextTrack() {
        if (this.repeatMode === 'one') {
            this.audio.currentTime = 0;
            if (this.isPlaying) {
                this.audio.play();
            }
            return;
        }
        
        if (this.isShuffled) {
            this.currentSongIndex = Math.floor(Math.random() * this.playlist.length);
        } else {
            this.currentSongIndex = (this.currentSongIndex + 1) % this.playlist.length;
        }
        
        this.loadCurrentSong();
        if (this.isPlaying) {
            this.audio.play().catch(console.error);
        }
    }
    
    previousTrack() {
        if (this.isShuffled) {
            this.currentSongIndex = Math.floor(Math.random() * this.playlist.length);
        } else {
            this.currentSongIndex = this.currentSongIndex === 0 ? 
                this.playlist.length - 1 : this.currentSongIndex - 1;
        }
        
        this.loadCurrentSong();
        if (this.isPlaying) {
            this.audio.play().catch(console.error);
        }
    }
    
    selectSong(index) {
        this.currentSongIndex = index;
        this.loadCurrentSong();
        if (this.isPlaying) {
            this.audio.play().catch(console.error);
        }
    }
    
    toggleShuffle() {
        this.isShuffled = !this.isShuffled;
        const shuffleBtn = document.getElementById('shuffleBtn');
        shuffleBtn.classList.toggle('active', this.isShuffled);
    }
    
    toggleRepeat() {
        const modes = ['off', 'all', 'one'];
        const currentIndex = modes.indexOf(this.repeatMode);
        this.repeatMode = modes[(currentIndex + 1) % modes.length];
        
        const repeatBtn = document.getElementById('repeatBtn');
        const indicator = document.getElementById('repeatIndicator');
        
        repeatBtn.classList.toggle('active', this.repeatMode !== 'off');
        
        if (this.repeatMode === 'one') {
            indicator.textContent = '1';
        } else {
            indicator.textContent = '';
        }
    }
    
    toggleMute() {
        this.isMuted = !this.isMuted;
        this.audio.volume = this.isMuted ? 0 : this.volume;
        this.updateVolumeDisplay();
    }
    
    seekTo(e) {
        const rect = e.currentTarget.getBoundingClientRect();
        const percentage = (e.clientX - rect.left) / rect.width;
        const currentSong = this.playlist[this.currentSongIndex];
        
        let duration = this.audio.duration;
        if (isNaN(duration) && currentSong && currentSong.duration) {
            duration = currentSong.duration;
        }
        
        if (duration > 0) {
            this.audio.currentTime = percentage * duration;
        }
    }
    
    setVolume(e) {
        const rect = e.currentTarget.getBoundingClientRect();
        const percentage = (e.clientX - rect.left) / rect.width;
        this.volume = Math.max(0, Math.min(1, percentage));
        this.isMuted = false;
        this.audio.volume = this.volume;
        this.updateVolumeDisplay();
    }
    
    handleSongEnd() {
        if (this.repeatMode === 'one') {
            this.audio.currentTime = 0;
            this.audio.play().catch(console.error);
        } else if (this.repeatMode === 'all' || this.currentSongIndex < this.playlist.length - 1) {
            this.nextTrack();
        } else {
            // End of playlist
            this.isPlaying = false;
            document.getElementById('playIcon').textContent = '▶';
            document.getElementById('mobilePlayIcon').textContent = '▶';
        }
    }
    
    formatTime(seconds) {
        if (isNaN(seconds)) return '0:00';
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }
}

// Initialize the music player when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new MusicPlayer();
});

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Prevent default only for our shortcuts
    switch(e.code) {
        case 'Space':
            e.preventDefault();
            document.getElementById('playBtn').click();
            break;
        case 'ArrowRight':
            if (e.ctrlKey || e.metaKey) {
                e.preventDefault();
                document.getElementById('nextBtn').click();
            }
            break;
        case 'ArrowLeft':
            if (e.ctrlKey || e.metaKey) {
                e.preventDefault();
                document.getElementById('prevBtn').click();
            }
            break;
    }
});

// Handle visibility change for better performance
document.addEventListener('visibilitychange', () => {
    // Pause auto-updates when tab is hidden
    if (document.hidden) {
        // Could pause certain animations or updates here
    }
});