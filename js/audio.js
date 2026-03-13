// 音频系统

class AudioSystem {
    constructor() {
        this.sounds = {};
        this.enabled = true;
        this.volume = 0.5;
    }
    
    // 加载音频（使用Web Audio API或简单的Audio对象）
    loadSound(name, url) {
        try {
            const audio = new Audio(url);
            audio.volume = this.volume;
            this.sounds[name] = audio;
        } catch (error) {
            console.warn(`Failed to load sound: ${name}`, error);
        }
    }
    
    // 播放音效
    playSound(name, volume = 1.0) {
        if (!this.enabled) return;
        
        try {
            const sound = this.sounds[name];
            if (sound) {
                sound.currentTime = 0;
                sound.volume = this.volume * volume;
                sound.play().catch(e => console.warn('Audio play failed:', e));
            }
        } catch (error) {
            console.warn(`Failed to play sound: ${name}`, error);
        }
    }
    
    // 停止音效
    stopSound(name) {
        try {
            const sound = this.sounds[name];
            if (sound) {
                sound.pause();
                sound.currentTime = 0;
            }
        } catch (error) {
            console.warn(`Failed to stop sound: ${name}`, error);
        }
    }
    
    // 播放背景音乐
    playBackgroundMusic(name, loop = true) {
        if (!this.enabled) return;
        
        try {
            const music = this.sounds[name];
            if (music) {
                music.loop = loop;
                music.volume = this.volume * 0.5;
                music.play().catch(e => console.warn('Music play failed:', e));
            }
        } catch (error) {
            console.warn(`Failed to play music: ${name}`, error);
        }
    }
    
    // 停止背景音乐
    stopBackgroundMusic() {
        for (const sound of Object.values(this.sounds)) {
            if (sound.loop) {
                sound.pause();
                sound.currentTime = 0;
            }
        }
    }
    
    // 设置音量
    setVolume(volume) {
        this.volume = Utils.clamp(volume, 0, 1);
        for (const sound of Object.values(this.sounds)) {
            sound.volume = this.volume;
        }
    }
    
    // 切换音效开关
    toggleEnabled() {
        this.enabled = !this.enabled;
        if (!this.enabled) {
            this.stopBackgroundMusic();
        }
    }
}
