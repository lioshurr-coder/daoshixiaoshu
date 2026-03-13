// 游戏引擎

class GameEngine {
    constructor(canvas) {
        this.canvas = canvas;
        this.running = false;
        this.lastTime = 0;
        this.playerNickname = '';
        
        // 初始化系统
        this.physicsSystem = new PhysicsSystem();
        this.collisionSystem = new CollisionSystem();
        this.audioSystem = new AudioSystem();
        this.inputSystem = new InputSystem();
        this.renderer = new RenderSystem(canvas);
        
        // 初始化管理器
        this.scoreManager = new ScoreManager();
        this.levelManager = new LevelManager();
        this.shopManager = new ShopManager();
        this.itemManager = new ItemManager();
        
        // 初始化状态管理器
        this.stateManager = new StateManager(this);
        
        // 加载音频（简化处理，实际需要音频文件）
        this.loadAudio();
    }
    
    loadAudio() {
        // 这里应该加载实际的音频文件
        // 由于没有音频文件，我们创建空的音频对象
        this.audioSystem.sounds = {
            lassoLaunch: { play: () => {}, pause: () => {}, currentTime: 0, volume: 0.5 },
            capture: { play: () => {}, pause: () => {}, currentTime: 0, volume: 0.5 },
            catAngry: { play: () => {}, pause: () => {}, currentTime: 0, volume: 0.5 },
            victory: { play: () => {}, pause: () => {}, currentTime: 0, volume: 0.5 },
            failure: { play: () => {}, pause: () => {}, currentTime: 0, volume: 0.5 },
            shopkeeper: { play: () => {}, pause: () => {}, currentTime: 0, volume: 0.5 }
        };
    }
    
    // 启动游戏
    start() {
        this.running = true;
        this.lastTime = performance.now();
        
        // 设置默认昵称
        this.playerNickname = '玩家';
        
        // 从主菜单开始
        this.stateManager.setState('mainMenu');
        
        this.gameLoop();
    }
    
    // 重置游戏（失败后重新开始）
    resetGame() {
        // 重置所有管理器
        this.scoreManager = new ScoreManager();
        this.levelManager = new LevelManager();
        this.shopManager = new ShopManager();
        this.itemManager = new ItemManager();
        
        // 加载第一关
        this.levelManager.loadLevel(1);
        this.stateManager.setState('levelPlaying');
    }
    
    // 游戏循环
    gameLoop() {
        if (!this.running) return;
        
        const currentTime = performance.now();
        const deltaTime = (currentTime - this.lastTime) / 1000; // 转换为秒
        this.lastTime = currentTime;
        
        // 限制deltaTime，避免大的时间跳跃
        const clampedDeltaTime = Math.min(deltaTime, 0.1);
        
        // 更新
        this.update(clampedDeltaTime);
        
        // 渲染
        this.render();
        
        // 请求下一帧
        requestAnimationFrame(() => this.gameLoop());
    }
    
    // 更新
    update(deltaTime) {
        this.stateManager.update(deltaTime);
    }
    
    // 渲染
    render() {
        this.stateManager.render(this.renderer);
    }
    
    // 设置状态
    setState(stateName, data = {}) {
        this.stateManager.setState(stateName, data);
    }
    
    // 暂停游戏
    pause() {
        this.running = false;
    }
    
    // 恢复游戏
    resume() {
        if (!this.running) {
            this.running = true;
            this.lastTime = performance.now();
            this.gameLoop();
        }
    }
}
