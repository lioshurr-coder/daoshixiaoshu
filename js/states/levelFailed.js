// 关卡失败状态

class LevelFailedState {
    constructor(gameEngine, data = {}) {
        this.gameEngine = gameEngine;
        this.reason = data.reason || 'time'; // 'time' 或 'cat'
        this.animationFrame = 0;
        
        this.retryButton = {
            x: CONFIG.CANVAS.WIDTH / 2 - 100,
            y: CONFIG.CANVAS.HEIGHT / 2 + 100,
            width: 200,
            height: 60,
            text: '重新开始',
            color: '#FF5722'
        };
        
        this.setupInput();
        this.gameEngine.audioSystem.playSound('failure');
    }
    
    setupInput() {
        this.clickHandler = (x, y) => {
            if (Utils.pointInRect(x, y, this.retryButton)) {
                this.retry();
            }
        };
        
        this.gameEngine.inputSystem.onMouseClick(this.clickHandler);
        
        this.keyDownHandler = (key) => {
            if (key === 'Enter') {
                this.retry();
            }
        };
        
        this.gameEngine.inputSystem.onKeyDown(this.keyDownHandler);
    }
    
    retry() {
        // 重置到本关开始时的卡路里
        this.gameEngine.scoreManager.resetToLevelStart();
        // 重新加载当前关卡
        this.gameEngine.levelManager.resetLevel();
        this.gameEngine.setState('levelPlaying');
    }
    
    update(deltaTime) {
        this.animationFrame++;
    }
    
    render(renderer) {
        renderer.clear();
        
        // 渲染背景
        const gradient = renderer.ctx.createLinearGradient(0, 0, 0, CONFIG.CANVAS.HEIGHT);
        gradient.addColorStop(0, '#8B0000');
        gradient.addColorStop(1, '#DC143C');
        renderer.ctx.fillStyle = gradient;
        renderer.ctx.fillRect(0, 0, CONFIG.CANVAS.WIDTH, CONFIG.CANVAS.HEIGHT);
        
        // 渲染失败文字（顶部）
        renderer.renderText('💀 游戏失败 💀', CONFIG.CANVAS.WIDTH / 2, 80, {
            size: 56,
            bold: true,
            color: '#FFFFFF',
            align: 'center',
            stroke: true,
            strokeColor: '#000000',
            strokeWidth: 5
        });
        
        // 根据失败原因渲染不同内容
        if (this.reason === 'cat') {
            this.renderCatFailure(renderer);
        } else {
            this.renderTimeFailure(renderer);
        }
        
        // 渲染重试按钮（底部）
        this.retryButton.y = 660;
        renderer.renderButton(this.retryButton);
    }
    
    renderTimeFailure(renderer) {
        // 渲染饿死的老鼠（中央偏上）
        const mouseY = 280;
        const mouse = new Mouse(CONFIG.CANVAS.WIDTH / 2, mouseY);
        mouse.state = 'dead';
        mouse.render(renderer.ctx);
        
        // 渲染墓碑（在老鼠上方）
        const tombstoneY = 200;
        renderer.ctx.fillStyle = '#808080';
        renderer.ctx.fillRect(CONFIG.CANVAS.WIDTH / 2 - 40, tombstoneY, 80, 100);
        renderer.ctx.beginPath();
        renderer.ctx.arc(CONFIG.CANVAS.WIDTH / 2, tombstoneY, 40, Math.PI, 0);
        renderer.ctx.fill();
        
        // 墓碑边框
        renderer.ctx.strokeStyle = '#000000';
        renderer.ctx.lineWidth = 3;
        renderer.ctx.strokeRect(CONFIG.CANVAS.WIDTH / 2 - 40, tombstoneY, 80, 100);
        renderer.ctx.beginPath();
        renderer.ctx.arc(CONFIG.CANVAS.WIDTH / 2, tombstoneY, 40, Math.PI, 0);
        renderer.ctx.stroke();
        
        // 墓碑文字
        renderer.renderText('饿死了', CONFIG.CANVAS.WIDTH / 2, tombstoneY + 40, {
            size: 24,
            bold: true,
            color: '#000000',
            align: 'center'
        });
        
        // 失败原因（中下部，信息框）
        const totalCalories = this.gameEngine.scoreManager.getCurrentCalories();
        const levelCalories = this.gameEngine.scoreManager.getLevelCalories();
        const target = this.gameEngine.scoreManager.getTargetCalories();
        
        // 信息框背景
        renderer.ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
        renderer.ctx.fillRect(CONFIG.CANVAS.WIDTH / 2 - 250, 480, 500, 140);
        
        renderer.renderText('时间到了，卡路里不足！', CONFIG.CANVAS.WIDTH / 2, 500, {
            size: 28,
            bold: true,
            color: '#FFFFFF',
            align: 'center'
        });
        
        renderer.renderText(`本关获得: ${levelCalories} / ${target}`, CONFIG.CANVAS.WIDTH / 2, 545, {
            size: 24,
            color: '#FFFFFF',
            align: 'center'
        });
        
        renderer.renderText(`累积卡路里: ${totalCalories}`, CONFIG.CANVAS.WIDTH / 2, 585, {
            size: 24,
            color: '#FFD700',
            align: 'center',
            bold: true
        });
    }
    
    renderCatFailure(renderer) {
        // 渲染猫（中央）
        const catY = 300;
        const cat = new Cat(CONFIG.CANVAS.WIDTH / 2, catY);
        cat.state = 'jumping';
        cat.render(renderer.ctx);
        
        // 渲染被压住的老鼠（猫下方）
        const mouse = new Mouse(CONFIG.CANVAS.WIDTH / 2, catY + 60);
        mouse.state = 'dead';
        mouse.render(renderer.ctx);
        
        // 猫的对话（上方）
        renderer.renderText('吃掉了！', CONFIG.CANVAS.WIDTH / 2, 180, {
            size: 44,
            bold: true,
            color: '#FFFFFF',
            align: 'center',
            stroke: true,
            strokeColor: '#000000',
            strokeWidth: 3
        });
        
        // 提示信息（下方，信息框）
        renderer.ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
        renderer.ctx.fillRect(CONFIG.CANVAS.WIDTH / 2 - 250, 500, 500, 100);
        
        renderer.renderText('不要惊醒猫！', CONFIG.CANVAS.WIDTH / 2, 530, {
            size: 32,
            bold: true,
            color: '#FFFFFF',
            align: 'center'
        });
        
        renderer.renderText('使用逗猫棒可以安抚愤怒的猫', CONFIG.CANVAS.WIDTH / 2, 570, {
            size: 20,
            color: '#FFD700',
            align: 'center'
        });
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
