// 状态管理器

class StateManager {
    constructor(gameEngine) {
        this.gameEngine = gameEngine;
        this.currentState = null;
        this.previousState = null;
        this.states = {
            'mainMenu': MainMenuState,
            'nicknameInput': NicknameInputState,
            'levelPlaying': LevelPlayingState,
            'levelPaused': LevelPausedState,
            'levelSuccess': LevelSuccessState,
            'levelFailed': LevelFailedState,
            'shop': ShopState,
            'gameComplete': GameCompleteState
        };
    }
    
    // 设置状态
    setState(stateName, data = {}) {
        // 清理当前状态
        if (this.currentState && this.currentState.cleanup) {
            this.currentState.cleanup();
        }
        
        // 保存之前的状态
        if (stateName !== 'levelPaused') {
            this.previousState = this.currentState;
        }
        
        // 创建新状态
        const StateClass = this.states[stateName];
        if (StateClass) {
            this.currentState = new StateClass(this.gameEngine, data);
        } else {
            console.error('State not found:', stateName);
        }
    }
    
    // 获取当前状态
    getCurrentState() {
        return this.currentState;
    }
    
    // 更新当前状态
    update(deltaTime) {
        if (this.currentState && this.currentState.update) {
            this.currentState.update(deltaTime);
        }
    }
    
    // 渲染当前状态
    render(renderer) {
        if (this.currentState && this.currentState.render) {
            this.currentState.render(renderer);
        }
    }
}
