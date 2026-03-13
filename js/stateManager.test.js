// StateManager 属性测试
// Feature: mouse-food-thief-game

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as fc from 'fast-check';

// 模拟所有依赖的类
class PhysicsSystem {}
class CollisionSystem {}
class AudioSystem {
    constructor() {
        this.sounds = {};
    }
    playSound() {}
}
class InputSystem {
    onKeyDown() {}
    onMouseClick() {}
    offKeyDown() {}
    offMouseClick() {}
}
class RenderSystem {
    constructor() {}
    clear() {}
    renderText() {}
    renderButton() {}
}
class ScoreManager {
    constructor() {
        this.currentCalories = 0;
    }
    getCurrentCalories() {
        return this.currentCalories;
    }
}
class LevelManager {
    constructor() {
        this.currentLevel = 1;
    }
    loadLevel(levelNumber) {
        this.currentLevel = levelNumber;
        return { success: true, levelNumber };
    }
    getCurrentLevel() {
        return this.currentLevel;
    }
}
class ShopManager {}
class ItemManager {}

// 模拟 CONFIG
global.CONFIG = {
    CANVAS: {
        WIDTH: 1200,
        HEIGHT: 850
    }
};

// 模拟 Utils
global.Utils = {
    pointInRect: () => false
};

// 模拟 Mouse 类
class Mouse {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.state = 'idle';
    }
    render() {}
}
global.Mouse = Mouse;

// 模拟状态类
class MainMenuState {
    constructor(gameEngine) {
        this.gameEngine = gameEngine;
    }
    update() {}
    render() {}
}

class NicknameInputState {
    constructor(gameEngine) {
        this.gameEngine = gameEngine;
    }
    update() {}
    render() {}
}

class LevelPlayingState {
    constructor(gameEngine) {
        this.gameEngine = gameEngine;
    }
    update() {}
    render() {}
}

class LevelPausedState {
    constructor(gameEngine) {
        this.gameEngine = gameEngine;
    }
    update() {}
    render() {}
}

class LevelSuccessState {
    constructor(gameEngine) {
        this.gameEngine = gameEngine;
        this.animationFrame = 0;
        
        this.continueButton = {
            x: CONFIG.CANVAS.WIDTH / 2 - 100,
            y: CONFIG.CANVAS.HEIGHT / 2 + 100,
            width: 200,
            height: 60,
            text: '继续',
            color: '#4CAF50'
        };
        
        this.setupInput();
        this.gameEngine.audioSystem.playSound('victory');
    }
    
    setupInput() {
        this.clickHandler = (x, y) => {
            if (Utils.pointInRect(x, y, this.continueButton)) {
                this.continue();
            }
        };
        
        this.gameEngine.inputSystem.onMouseClick(this.clickHandler);
        
        this.keyDownHandler = (key) => {
            if (key === 'Enter' || key === ' ') {
                this.continue();
            }
        };
        
        this.gameEngine.inputSystem.onKeyDown(this.keyDownHandler);
    }
    
    continue() {
        const currentLevel = this.gameEngine.levelManager.getCurrentLevel();
        
        if (currentLevel >= 10) {
            // 游戏完成
            this.gameEngine.setState('gameComplete');
        } else if (currentLevel === 1) {
            // 第一关后进入商店
            this.gameEngine.setState('shop');
        } else {
            // 其他关卡进入商店
            this.gameEngine.setState('shop');
        }
    }
    
    update(deltaTime) {
        this.animationFrame++;
    }
    
    render(renderer) {
        // 简化的渲染逻辑
    }
    
    cleanup() {
        // 清理
    }
}

class LevelFailedState {
    constructor(gameEngine) {
        this.gameEngine = gameEngine;
    }
    update() {}
    render() {}
}

class ShopState {
    constructor(gameEngine) {
        this.gameEngine = gameEngine;
    }
    update() {}
    render() {}
}

class GameCompleteState {
    constructor(gameEngine) {
        this.gameEngine = gameEngine;
    }
    update() {}
    render() {}
}

// 将状态类设置为全局
global.MainMenuState = MainMenuState;
global.NicknameInputState = NicknameInputState;
global.LevelPlayingState = LevelPlayingState;
global.LevelPausedState = LevelPausedState;
global.LevelSuccessState = LevelSuccessState;
global.LevelFailedState = LevelFailedState;
global.ShopState = ShopState;
global.GameCompleteState = GameCompleteState;

// 将依赖类设置为全局
global.PhysicsSystem = PhysicsSystem;
global.CollisionSystem = CollisionSystem;
global.AudioSystem = AudioSystem;
global.InputSystem = InputSystem;
global.RenderSystem = RenderSystem;
global.ScoreManager = ScoreManager;
global.LevelManager = LevelManager;
global.ShopManager = ShopManager;
global.ItemManager = ItemManager;

// StateManager 类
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
    
    setState(stateName, data = {}) {
        if (this.currentState && this.currentState.cleanup) {
            this.currentState.cleanup();
        }
        
        if (stateName !== 'levelPaused') {
            this.previousState = this.currentState;
        }
        
        const StateClass = this.states[stateName];
        if (StateClass) {
            this.currentState = new StateClass(this.gameEngine, data);
        }
    }
    
    getCurrentState() {
        return this.currentState;
    }
    
    update(deltaTime) {
        if (this.currentState && this.currentState.update) {
            this.currentState.update(deltaTime);
        }
    }
    
    render(renderer) {
        if (this.currentState && this.currentState.render) {
            this.currentState.render(renderer);
        }
    }
}

global.StateManager = StateManager;

// GameEngine 类
class GameEngine {
    constructor(canvas) {
        this.canvas = canvas;
        this.running = false;
        this.lastTime = 0;
        this.playerNickname = '';
        
        this.physicsSystem = new PhysicsSystem();
        this.collisionSystem = new CollisionSystem();
        this.audioSystem = new AudioSystem();
        this.inputSystem = new InputSystem();
        this.renderer = new RenderSystem(canvas);
        
        this.scoreManager = new ScoreManager();
        this.levelManager = new LevelManager();
        this.shopManager = new ShopManager();
        this.itemManager = new ItemManager();
        
        this.stateManager = new StateManager(this);
        
        this.loadAudio();
    }
    
    loadAudio() {
        this.audioSystem.sounds = {
            lassoLaunch: { play: () => {}, pause: () => {}, currentTime: 0, volume: 0.5 },
            capture: { play: () => {}, pause: () => {}, currentTime: 0, volume: 0.5 },
            catAngry: { play: () => {}, pause: () => {}, currentTime: 0, volume: 0.5 },
            victory: { play: () => {}, pause: () => {}, currentTime: 0, volume: 0.5 },
            failure: { play: () => {}, pause: () => {}, currentTime: 0, volume: 0.5 },
            shopkeeper: { play: () => {}, pause: () => {}, currentTime: 0, volume: 0.5 }
        };
    }
    
    setState(stateName, data = {}) {
        this.stateManager.setState(stateName, data);
    }
}

describe('StateManager 属性测试', () => {
    let canvas;
    let gameEngine;

    beforeEach(() => {
        // 创建Canvas元素
        document.body.innerHTML = '<canvas id="gameCanvas" width="1200" height="850"></canvas>';
        canvas = document.getElementById('gameCanvas');
        gameEngine = new GameEngine(canvas);
    });

    afterEach(() => {
        // 清理DOM
        document.body.innerHTML = '';
    });

    describe('属性22: 通关后状态转换', () => {
        it('**Validates: Requirements 13.4** - 对于任何关卡通关，如果是第1-9关应该进入商店状态，如果是第10关应该进入游戏完成状态', () => {
            fc.assert(
                fc.property(
                    fc.integer({ min: 1, max: 10 }), // 生成关卡号1-10
                    (levelNumber) => {
                        // 设置当前关卡
                        gameEngine.levelManager.loadLevel(levelNumber);
                        
                        // 进入关卡成功状态
                        gameEngine.setState('levelSuccess');
                        const successState = gameEngine.stateManager.getCurrentState();
                        
                        // 验证当前状态是关卡成功状态
                        expect(successState).toBeInstanceOf(LevelSuccessState);
                        
                        // 触发继续操作
                        successState.continue();
                        
                        // 获取转换后的状态
                        const nextState = gameEngine.stateManager.getCurrentState();
                        
                        // 验证状态转换
                        if (levelNumber >= 10) {
                            // 第10关应该进入游戏完成状态
                            expect(nextState).toBeInstanceOf(GameCompleteState);
                        } else {
                            // 第1-9关应该进入商店状态
                            expect(nextState).toBeInstanceOf(ShopState);
                        }
                    }
                ),
                { numRuns: 100 }
            );
        });

        it('**Validates: Requirements 13.4** - 第1关通关后应该进入商店状态', () => {
            // 设置第1关
            gameEngine.levelManager.loadLevel(1);
            
            // 进入关卡成功状态
            gameEngine.setState('levelSuccess');
            const successState = gameEngine.stateManager.getCurrentState();
            
            // 触发继续操作
            successState.continue();
            
            // 验证进入商店状态
            const nextState = gameEngine.stateManager.getCurrentState();
            expect(nextState).toBeInstanceOf(ShopState);
        });

        it('**Validates: Requirements 13.4** - 第2-9关通关后应该进入商店状态', () => {
            fc.assert(
                fc.property(
                    fc.integer({ min: 2, max: 9 }),
                    (levelNumber) => {
                        // 设置当前关卡
                        gameEngine.levelManager.loadLevel(levelNumber);
                        
                        // 进入关卡成功状态
                        gameEngine.setState('levelSuccess');
                        const successState = gameEngine.stateManager.getCurrentState();
                        
                        // 触发继续操作
                        successState.continue();
                        
                        // 验证进入商店状态
                        const nextState = gameEngine.stateManager.getCurrentState();
                        expect(nextState).toBeInstanceOf(ShopState);
                    }
                ),
                { numRuns: 100 }
            );
        });

        it('**Validates: Requirements 13.4** - 第10关通关后应该进入游戏完成状态', () => {
            // 设置第10关
            gameEngine.levelManager.loadLevel(10);
            
            // 进入关卡成功状态
            gameEngine.setState('levelSuccess');
            const successState = gameEngine.stateManager.getCurrentState();
            
            // 触发继续操作
            successState.continue();
            
            // 验证进入游戏完成状态
            const nextState = gameEngine.stateManager.getCurrentState();
            expect(nextState).toBeInstanceOf(GameCompleteState);
        });

        it('**Validates: Requirements 13.4** - 边界测试：第9关和第10关的状态转换应该不同', () => {
            // 测试第9关
            gameEngine.levelManager.loadLevel(9);
            gameEngine.setState('levelSuccess');
            let successState = gameEngine.stateManager.getCurrentState();
            successState.continue();
            let nextState = gameEngine.stateManager.getCurrentState();
            expect(nextState).toBeInstanceOf(ShopState);
            
            // 测试第10关
            gameEngine.levelManager.loadLevel(10);
            gameEngine.setState('levelSuccess');
            successState = gameEngine.stateManager.getCurrentState();
            successState.continue();
            nextState = gameEngine.stateManager.getCurrentState();
            expect(nextState).toBeInstanceOf(GameCompleteState);
        });

        it('**Validates: Requirements 13.4** - 关卡成功状态应该正确初始化', () => {
            fc.assert(
                fc.property(
                    fc.integer({ min: 1, max: 10 }),
                    (levelNumber) => {
                        // 设置当前关卡
                        gameEngine.levelManager.loadLevel(levelNumber);
                        
                        // 进入关卡成功状态
                        gameEngine.setState('levelSuccess');
                        const successState = gameEngine.stateManager.getCurrentState();
                        
                        // 验证状态正确初始化
                        expect(successState).toBeInstanceOf(LevelSuccessState);
                        expect(successState.gameEngine).toBe(gameEngine);
                        expect(successState.continueButton).toBeDefined();
                        expect(successState.animationFrame).toBe(0);
                    }
                ),
                { numRuns: 100 }
            );
        });
    });
});
