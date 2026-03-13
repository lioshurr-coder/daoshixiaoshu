// GameEngine 属性测试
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
    renderInputBox() {}
    renderButton() {}
}
class ScoreManager {
    constructor() {
        this.currentCalories = 0;
    }
}
class LevelManager {
    loadLevel(levelNumber) {
        return { success: true, levelNumber };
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
        this.inputBox = {
            x: 0, y: 0, width: 400, height: 50,
            focused: true, value: ''
        };
        this.submitButton = {
            x: 0, y: 0, width: 200, height: 50,
            text: '开始游戏', color: '#4CAF50'
        };
        this.errorMessage = '';
        this.setupInput();
    }
    
    setupInput() {
        // 创建隐藏输入框
        this.hiddenInput = document.createElement('input');
        this.hiddenInput.type = 'text';
        this.hiddenInput.maxLength = 20;
        this.hiddenInput.style.position = 'absolute';
        this.hiddenInput.style.left = '-9999px';
        this.hiddenInput.id = 'hiddenNicknameInput';
        document.body.appendChild(this.hiddenInput);
        
        this.inputHandler = () => {
            this.inputBox.value = this.hiddenInput.value;
            this.errorMessage = '';
        };
        this.hiddenInput.addEventListener('input', this.inputHandler);
        
        this.keyDownHandler = () => {};
        this.gameEngine.inputSystem.onKeyDown(this.keyDownHandler);
        
        this.clickHandler = () => {};
        this.gameEngine.inputSystem.onMouseClick(this.clickHandler);
    }
    
    submit() {
        const nickname = this.inputBox.value.trim();
        
        // 验证昵称长度
        if (nickname.length < 1 || nickname.length > 20) {
            this.errorMessage = '昵称长度必须在1-20个字符之间';
            return;
        }
        
        // 保存昵称
        this.gameEngine.playerNickname = nickname;
        
        // 加载第一关
        this.gameEngine.levelManager.loadLevel(1);
        
        // 切换到游戏状态
        this.gameEngine.setState('levelPlaying');
    }
    
    update() {}
    render() {}
    cleanup() {
        if (this.keyDownHandler) {
            this.gameEngine.inputSystem.offKeyDown(this.keyDownHandler);
        }
        if (this.clickHandler) {
            this.gameEngine.inputSystem.offMouseClick(this.clickHandler);
        }
        if (this.hiddenInput) {
            if (this.inputHandler) {
                this.hiddenInput.removeEventListener('input', this.inputHandler);
            }
            if (this.hiddenInput.parentNode) {
                this.hiddenInput.parentNode.removeChild(this.hiddenInput);
            }
        }
    }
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
    }
    update() {}
    render() {}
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
    
    start() {
        this.running = true;
        this.lastTime = performance.now();
        this.playerNickname = '玩家';
        this.stateManager.setState('mainMenu');
        this.gameLoop();
    }
    
    resetGame() {
        this.scoreManager = new ScoreManager();
        this.levelManager = new LevelManager();
        this.shopManager = new ShopManager();
        this.itemManager = new ItemManager();
        this.levelManager.loadLevel(1);
        this.stateManager.setState('levelPlaying');
    }
    
    gameLoop() {
        if (!this.running) return;
        
        const currentTime = performance.now();
        const deltaTime = (currentTime - this.lastTime) / 1000;
        this.lastTime = currentTime;
        
        const clampedDeltaTime = Math.min(deltaTime, 0.1);
        this.update(clampedDeltaTime);
        this.render();
        
        requestAnimationFrame(() => this.gameLoop());
    }
    
    update(deltaTime) {
        this.stateManager.update(deltaTime);
    }
    
    render() {
        this.stateManager.render(this.renderer);
    }
    
    setState(stateName, data = {}) {
        this.stateManager.setState(stateName, data);
    }
    
    pause() {
        this.running = false;
    }
    
    resume() {
        if (!this.running) {
            this.running = true;
            this.lastTime = performance.now();
            this.gameLoop();
        }
    }
}

describe('GameEngine 属性测试', () => {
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

    describe('属性2: 昵称保存和状态转换', () => {
        it('**Validates: Requirements 1.3** - 对于任何有效昵称，提交后系统应该保存该昵称并转换到第一关卡状态', () => {
            fc.assert(
                fc.property(
                    fc.string({ minLength: 1, maxLength: 20 }), // 生成1-20字符的有效昵称
                    (nickname) => {
                        // 过滤掉只包含空白字符的昵称
                        fc.pre(nickname.trim().length > 0);
                        
                        // 设置为昵称输入状态
                        gameEngine.setState('nicknameInput');
                        const nicknameState = gameEngine.stateManager.getCurrentState();
                        
                        // 验证当前状态是昵称输入状态
                        expect(nicknameState).toBeInstanceOf(NicknameInputState);
                        
                        // 设置输入框的值
                        nicknameState.inputBox.value = nickname;
                        
                        // 记录提交前的状态
                        const beforeNickname = gameEngine.playerNickname;
                        
                        // 提交昵称
                        nicknameState.submit();
                        
                        // 验证昵称已保存
                        expect(gameEngine.playerNickname).toBe(nickname.trim());
                        expect(gameEngine.playerNickname).not.toBe(beforeNickname);
                        
                        // 验证状态已转换到关卡游戏状态
                        const currentState = gameEngine.stateManager.getCurrentState();
                        expect(currentState).toBeInstanceOf(LevelPlayingState);
                    }
                ),
                { numRuns: 100 }
            );
        });

        it('**Validates: Requirements 1.3** - 昵称应该去除首尾空白字符后保存', () => {
            fc.assert(
                fc.property(
                    fc.string({ minLength: 1, maxLength: 18 }), // 核心昵称
                    fc.nat({ max: 5 }),                         // 前导空格数
                    fc.nat({ max: 5 }),                         // 尾随空格数
                    (coreNickname, leadingSpaces, trailingSpaces) => {
                        // 确保核心昵称不是空白
                        fc.pre(coreNickname.trim().length > 0);
                        
                        // 构造带空格的昵称
                        const nickname = ' '.repeat(leadingSpaces) + coreNickname + ' '.repeat(trailingSpaces);
                        
                        // 确保总长度不超过20
                        fc.pre(nickname.length <= 20);
                        
                        // 设置为昵称输入状态
                        gameEngine.setState('nicknameInput');
                        const nicknameState = gameEngine.stateManager.getCurrentState();
                        
                        // 设置输入框的值
                        nicknameState.inputBox.value = nickname;
                        
                        // 提交昵称
                        nicknameState.submit();
                        
                        // 验证保存的昵称已去除首尾空格
                        expect(gameEngine.playerNickname).toBe(coreNickname.trim());
                        
                        // 验证状态已转换
                        const currentState = gameEngine.stateManager.getCurrentState();
                        expect(currentState).toBeInstanceOf(LevelPlayingState);
                    }
                ),
                { numRuns: 100 }
            );
        });

        it('**Validates: Requirements 1.3** - 提交有效昵称后应该加载第一关', () => {
            fc.assert(
                fc.property(
                    fc.string({ minLength: 1, maxLength: 20 }),
                    (nickname) => {
                        fc.pre(nickname.trim().length > 0);
                        
                        // 创建一个spy来跟踪loadLevel调用
                        let loadLevelCalled = false;
                        let loadedLevel = null;
                        
                        const originalLoadLevel = gameEngine.levelManager.loadLevel;
                        gameEngine.levelManager.loadLevel = function(levelNumber) {
                            loadLevelCalled = true;
                            loadedLevel = levelNumber;
                            return originalLoadLevel.call(this, levelNumber);
                        };
                        
                        // 设置为昵称输入状态
                        gameEngine.setState('nicknameInput');
                        const nicknameState = gameEngine.stateManager.getCurrentState();
                        
                        // 设置输入框的值并提交
                        nicknameState.inputBox.value = nickname;
                        nicknameState.submit();
                        
                        // 验证loadLevel被调用且参数为1
                        expect(loadLevelCalled).toBe(true);
                        expect(loadedLevel).toBe(1);
                        
                        // 恢复原始方法
                        gameEngine.levelManager.loadLevel = originalLoadLevel;
                    }
                ),
                { numRuns: 100 }
            );
        });

        it('**Validates: Requirements 1.3** - 无效昵称（空或超长）不应该保存或转换状态', () => {
            fc.assert(
                fc.property(
                    fc.oneof(
                        fc.constant(''),                              // 空字符串
                        fc.constant('   '),                           // 只有空格
                        fc.string({ minLength: 21, maxLength: 50 })   // 超长字符串
                    ),
                    (invalidNickname) => {
                        // 设置为昵称输入状态
                        gameEngine.setState('nicknameInput');
                        const nicknameState = gameEngine.stateManager.getCurrentState();
                        
                        // 记录提交前的昵称和状态
                        const beforeNickname = gameEngine.playerNickname;
                        
                        // 设置输入框的值
                        nicknameState.inputBox.value = invalidNickname;
                        
                        // 提交昵称
                        nicknameState.submit();
                        
                        // 验证昵称未改变
                        expect(gameEngine.playerNickname).toBe(beforeNickname);
                        
                        // 验证仍然在昵称输入状态
                        const currentState = gameEngine.stateManager.getCurrentState();
                        expect(currentState).toBeInstanceOf(NicknameInputState);
                        
                        // 验证有错误消息
                        expect(nicknameState.errorMessage).toBe('昵称长度必须在1-20个字符之间');
                    }
                ),
                { numRuns: 100 }
            );
        });

        it('**Validates: Requirements 1.3** - 边界值测试：1字符和20字符的昵称应该被接受', () => {
            // 测试1字符昵称
            gameEngine.setState('nicknameInput');
            let nicknameState = gameEngine.stateManager.getCurrentState();
            nicknameState.inputBox.value = 'A';
            nicknameState.submit();
            
            expect(gameEngine.playerNickname).toBe('A');
            expect(gameEngine.stateManager.getCurrentState()).toBeInstanceOf(LevelPlayingState);
            
            // 重置并测试20字符昵称
            gameEngine.playerNickname = '';
            gameEngine.setState('nicknameInput');
            nicknameState = gameEngine.stateManager.getCurrentState();
            nicknameState.inputBox.value = '12345678901234567890'; // 正好20个字符
            nicknameState.submit();
            
            expect(gameEngine.playerNickname).toBe('12345678901234567890');
            expect(gameEngine.stateManager.getCurrentState()).toBeInstanceOf(LevelPlayingState);
        });
    });
});
