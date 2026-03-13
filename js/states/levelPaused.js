// 关卡暂停状态

class LevelPausedState {
    constructor(gameEngine) {
        this.gameEngine = gameEngine;
        
        // 保存之前的状态（从stateManager获取）
        this.previousState = gameEngine.stateManager.previousState;
        
        this.resumeButton = {
            x: CONFIG.CANVAS.WIDTH / 2 - 100,
            y: CONFIG.CANVAS.HEIGHT / 2 - 30,
            width: 200,
            height: 60,
            text: '继续游戏',
            color: '#4CAF50'
        };
        
        this.setupInput();
        
        // 暂停计时器
        if (this.previousState && this.previousState.timer) {
            this.previousState.timer.pause();
        }
    }
    
    setupInput() {
        this.keyDownHandler = (key) => {
            if (key === 'p' || key === 'P' || key === 'Escape') {
                this.resume();
            }
        };
        
        this.gameEngine.inputSystem.onKeyDown(this.keyDownHandler);
        
        this.clickHandler = (x, y) => {
            if (Utils.pointInRect(x, y, this.resumeButton)) {
                this.resume();
            }
        };
        
        this.gameEngine.inputSystem.onMouseClick(this.clickHandler);
    }
    
    resume() {
        // 先清理暂停状态的事件监听器
        this.cleanup();
        
        // 恢复计时器
        if (this.previousState && this.previousState.timer) {
            this.previousState.timer.resume();
        }
        
        // 恢复到之前的状态
        this.gameEngine.stateManager.currentState = this.previousState;
    }
    
    update(deltaTime) {
        // 暂停状态不更新游戏逻辑
    }
    
    render(renderer) {
        // 渲染之前的游戏画面（半透明）
        if (this.previousState) {
            this.previousState.render(renderer);
        }
        
        // 渲染暗色遮罩
        renderer.ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        renderer.ctx.fillRect(0, 0, CONFIG.CANVAS.WIDTH, CONFIG.CANVAS.HEIGHT);
        
        // 渲染暂停文字
        renderer.renderText('游戏暂停', CONFIG.CANVAS.WIDTH / 2, CONFIG.CANVAS.HEIGHT / 2 - 100, {
            size: 48,
            bold: true,
            color: '#FFFFFF',
            align: 'center',
            stroke: true,
            strokeColor: '#000000',
            strokeWidth: 4
        });
        
        // 渲染继续按钮
        renderer.renderButton(this.resumeButton);
    }
    
    cleanup() {
        if (this.keyDownHandler) {
            this.gameEngine.inputSystem.removeKeyDownCallback(this.keyDownHandler);
        }
        if (this.clickHandler) {
            this.gameEngine.inputSystem.removeMouseClickCallback(this.clickHandler);
        }
    }
}
