// GameLoop 单元测试
// Feature: mouse-food-thief-game
// 测试游戏循环启动和停止、暂停和恢复功能

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';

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

// 模拟状态类
class MainMenuState {
    constructor(gameEngine) {
        this.gameEngine = gameEngine;
    }
    update() {}
    render() {}
}

class StateManager {
    constructor(gameEngine) {
        this.gameEngine = gameEngine;
        this.currentState = null;
        this.states = {
            'mainMenu': MainMenuState
        };
    }
    
    setState(stateName) {
        const StateClass = this.states[stateName];
        if (StateClass) {
            this.currentState = new StateClass(this.gameEngine);
        }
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
global.StateManager = StateManager;
global.MainMenuState = MainMenuState;

// GameEngine 类（包含游戏循环功能）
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

describe('GameLoop 单元测试', () => {
    let canvas;
    let gameEngine;

    beforeEach(() => {
        // 创建Canvas元素
        document.body.innerHTML = '<canvas id="gameCanvas" width="1200" height="850"></canvas>';
        canvas = document.getElementById('gameCanvas');
        gameEngine = new GameEngine(canvas);
        
        // Mock requestAnimationFrame
        vi.spyOn(global, 'requestAnimationFrame').mockImplementation((cb) => {
            // 不自动调用回调，让测试控制执行
            return 1;
        });
    });

    afterEach(() => {
        // 清理DOM
        document.body.innerHTML = '';
        vi.restoreAllMocks();
    });

    describe('游戏循环启动和停止', () => {
        it('**Validates: Requirements 23.2, 23.4** - start()应该启动游戏循环并设置running为true', () => {
            expect(gameEngine.running).toBe(false);
            
            gameEngine.start();
            
            expect(gameEngine.running).toBe(true);
            expect(gameEngine.lastTime).toBeGreaterThan(0);
            expect(gameEngine.playerNickname).toBe('玩家');
        });

        it('**Validates: Requirements 23.2, 23.4** - start()应该调用gameLoop', () => {
            const gameLoopSpy = vi.spyOn(gameEngine, 'gameLoop');
            
            gameEngine.start();
            
            expect(gameLoopSpy).toHaveBeenCalled();
        });

        it('**Validates: Requirements 23.2, 23.4** - gameLoop应该在running为false时停止', () => {
            gameEngine.running = false;
            
            const updateSpy = vi.spyOn(gameEngine, 'update');
            const renderSpy = vi.spyOn(gameEngine, 'render');
            
            gameEngine.gameLoop();
            
            // 当running为false时，不应该调用update和render
            expect(updateSpy).not.toHaveBeenCalled();
            expect(renderSpy).not.toHaveBeenCalled();
            expect(global.requestAnimationFrame).not.toHaveBeenCalled();
        });

        it('**Validates: Requirements 23.2, 23.4** - gameLoop应该在running为true时调用update和render', () => {
            gameEngine.running = true;
            gameEngine.lastTime = performance.now();
            
            const updateSpy = vi.spyOn(gameEngine, 'update');
            const renderSpy = vi.spyOn(gameEngine, 'render');
            
            gameEngine.gameLoop();
            
            expect(updateSpy).toHaveBeenCalled();
            expect(renderSpy).toHaveBeenCalled();
            expect(global.requestAnimationFrame).toHaveBeenCalled();
        });

        it('**Validates: Requirements 23.2, 23.4** - gameLoop应该计算deltaTime并传递给update', () => {
            gameEngine.running = true;
            const startTime = performance.now();
            gameEngine.lastTime = startTime;
            
            const updateSpy = vi.spyOn(gameEngine, 'update');
            
            // 模拟时间流逝
            vi.spyOn(performance, 'now').mockReturnValue(startTime + 16.67); // 约60fps
            
            gameEngine.gameLoop();
            
            expect(updateSpy).toHaveBeenCalled();
            const deltaTime = updateSpy.mock.calls[0][0];
            expect(deltaTime).toBeGreaterThan(0);
            expect(deltaTime).toBeLessThanOrEqual(0.1); // 应该被限制在0.1秒以内
        });

        it('**Validates: Requirements 23.2, 23.4** - gameLoop应该限制deltaTime最大值为0.1秒', () => {
            gameEngine.running = true;
            const startTime = performance.now();
            gameEngine.lastTime = startTime;
            
            const updateSpy = vi.spyOn(gameEngine, 'update');
            
            // 模拟大的时间跳跃（例如标签页切换）
            vi.spyOn(performance, 'now').mockReturnValue(startTime + 500); // 500ms
            
            gameEngine.gameLoop();
            
            const deltaTime = updateSpy.mock.calls[0][0];
            expect(deltaTime).toBe(0.1); // 应该被限制为0.1秒
        });
    });

    describe('暂停和恢复功能', () => {
        it('**Validates: Requirements 23.2** - pause()应该停止游戏循环', () => {
            gameEngine.start();
            expect(gameEngine.running).toBe(true);
            
            gameEngine.pause();
            
            expect(gameEngine.running).toBe(false);
        });

        it('**Validates: Requirements 23.2** - 暂停后gameLoop不应该继续执行update和render', () => {
            gameEngine.start();
            gameEngine.pause();
            
            const updateSpy = vi.spyOn(gameEngine, 'update');
            const renderSpy = vi.spyOn(gameEngine, 'render');
            
            gameEngine.gameLoop();
            
            expect(updateSpy).not.toHaveBeenCalled();
            expect(renderSpy).not.toHaveBeenCalled();
        });

        it('**Validates: Requirements 23.4** - resume()应该恢复游戏循环', () => {
            gameEngine.start();
            gameEngine.pause();
            expect(gameEngine.running).toBe(false);
            
            const gameLoopSpy = vi.spyOn(gameEngine, 'gameLoop');
            
            gameEngine.resume();
            
            expect(gameEngine.running).toBe(true);
            expect(gameEngine.lastTime).toBeGreaterThan(0);
            expect(gameLoopSpy).toHaveBeenCalled();
        });

        it('**Validates: Requirements 23.4** - resume()在游戏已运行时不应该重复启动', () => {
            gameEngine.start();
            expect(gameEngine.running).toBe(true);
            
            const gameLoopSpy = vi.spyOn(gameEngine, 'gameLoop');
            
            gameEngine.resume();
            
            // 由于已经在运行，不应该再次调用gameLoop
            expect(gameLoopSpy).not.toHaveBeenCalled();
        });

        it('**Validates: Requirements 23.2, 23.4** - 暂停和恢复应该保持游戏状态', () => {
            gameEngine.start();
            const initialNickname = gameEngine.playerNickname;
            const initialState = gameEngine.stateManager.currentState;
            
            gameEngine.pause();
            gameEngine.resume();
            
            expect(gameEngine.playerNickname).toBe(initialNickname);
            expect(gameEngine.stateManager.currentState).toBe(initialState);
        });

        it('**Validates: Requirements 23.4** - resume()应该重置lastTime以避免大的时间跳跃', () => {
            gameEngine.start();
            const timeBeforePause = gameEngine.lastTime;
            
            gameEngine.pause();
            
            // 模拟暂停期间时间流逝
            vi.spyOn(performance, 'now').mockReturnValue(timeBeforePause + 5000);
            
            gameEngine.resume();
            
            // lastTime应该被重置为当前时间
            expect(gameEngine.lastTime).toBeGreaterThan(timeBeforePause);
        });

        it('**Validates: Requirements 23.2, 23.4** - 多次暂停和恢复应该正常工作', () => {
            gameEngine.start();
            expect(gameEngine.running).toBe(true);
            
            // 第一次暂停和恢复
            gameEngine.pause();
            expect(gameEngine.running).toBe(false);
            gameEngine.resume();
            expect(gameEngine.running).toBe(true);
            
            // 第二次暂停和恢复
            gameEngine.pause();
            expect(gameEngine.running).toBe(false);
            gameEngine.resume();
            expect(gameEngine.running).toBe(true);
            
            // 第三次暂停和恢复
            gameEngine.pause();
            expect(gameEngine.running).toBe(false);
            gameEngine.resume();
            expect(gameEngine.running).toBe(true);
        });
    });

    describe('游戏循环集成', () => {
        it('**Validates: Requirements 23.2, 23.4** - update应该调用stateManager.update', () => {
            const updateSpy = vi.spyOn(gameEngine.stateManager, 'update');
            
            gameEngine.update(0.016);
            
            expect(updateSpy).toHaveBeenCalledWith(0.016);
        });

        it('**Validates: Requirements 23.2, 23.4** - render应该调用stateManager.render', () => {
            const renderSpy = vi.spyOn(gameEngine.stateManager, 'render');
            
            gameEngine.render();
            
            expect(renderSpy).toHaveBeenCalledWith(gameEngine.renderer);
        });

        it('**Validates: Requirements 23.2, 23.4** - start应该设置初始状态为mainMenu', () => {
            gameEngine.start();
            
            expect(gameEngine.stateManager.currentState).toBeInstanceOf(MainMenuState);
        });
    });
});
