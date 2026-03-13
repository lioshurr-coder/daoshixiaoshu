// 计时器类

class Timer {
    constructor(duration) {
        this.duration = duration * 1000; // 转换为毫秒
        this.startTime = 0;
        this.pausedTime = 0;
        this.isPaused = false;
        this.isRunning = false;
    }
    
    // 开始计时
    start() {
        this.startTime = Date.now();
        this.pausedTime = 0;
        this.isPaused = false;
        this.isRunning = true;
    }
    
    // 暂停
    pause() {
        if (this.isRunning && !this.isPaused) {
            this.pausedTime = Date.now();
            this.isPaused = true;
        }
    }
    
    // 恢复
    resume() {
        if (this.isRunning && this.isPaused) {
            const pauseDuration = Date.now() - this.pausedTime;
            this.startTime += pauseDuration;
            this.isPaused = false;
        }
    }
    
    // 获取剩余时间（秒）
    getRemainingTime() {
        if (!this.isRunning) return this.duration / 1000;
        
        const currentTime = this.isPaused ? this.pausedTime : Date.now();
        const elapsed = currentTime - this.startTime;
        const remaining = Math.max(0, this.duration - elapsed);
        return Math.ceil(remaining / 1000);
    }
    
    // 检查时间是否到
    isTimeUp() {
        if (!this.isRunning) return false;
        
        const currentTime = this.isPaused ? this.pausedTime : Date.now();
        const elapsed = currentTime - this.startTime;
        return elapsed >= this.duration;
    }
    
    // 停止
    stop() {
        this.isRunning = false;
        this.isPaused = false;
    }
}
