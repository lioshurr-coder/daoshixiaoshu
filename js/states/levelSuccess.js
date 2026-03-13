// 关卡成功状态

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
            if (key === 'Enter') {
                this.continue();
            }
        };
        
        this.gameEngine.inputSystem.onKeyDown(this.keyDownHandler);
    }
    
    continue() {
        const currentLevel = this.gameEngine.levelManager.getCurrentLevel();
        
        if (currentLevel >= LEVEL_CONFIGS.length) {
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
        renderer.clear();
        
        // 渲染背景
        const gradient = renderer.ctx.createLinearGradient(0, 0, 0, CONFIG.CANVAS.HEIGHT);
        gradient.addColorStop(0, '#FFD700');
        gradient.addColorStop(1, '#FFA500');
        renderer.ctx.fillStyle = gradient;
        renderer.ctx.fillRect(0, 0, CONFIG.CANVAS.WIDTH, CONFIG.CANVAS.HEIGHT);
        
        // 渲染庆祝动画（在上方）
        this.renderCelebration(renderer);
        
        // 渲染成功文字（顶部）
        renderer.renderText('🎉 通关成功！🎉', CONFIG.CANVAS.WIDTH / 2, 80, {
            size: 56,
            bold: true,
            color: '#FFFFFF',
            align: 'center',
            stroke: true,
            strokeColor: '#FF6347',
            strokeWidth: 5
        });
        
        // 渲染老鼠说话（中上部）
        renderer.renderText('吃饱啦！', CONFIG.CANVAS.WIDTH / 2, 180, {
            size: 40,
            bold: true,
            color: '#FFFFFF',
            align: 'center',
            stroke: true,
            strokeColor: '#000000',
            strokeWidth: 3
        });
        
        // 渲染关卡信息（中下部，避开动画区域）
        const level = this.gameEngine.levelManager.getCurrentLevel();
        const totalCalories = this.gameEngine.scoreManager.getCurrentCalories();
        const levelCalories = this.gameEngine.scoreManager.getLevelCalories();
        const target = this.gameEngine.scoreManager.getTargetCalories();
        
        // 信息框背景
        renderer.ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        renderer.ctx.fillRect(CONFIG.CANVAS.WIDTH / 2 - 250, 480, 500, 140);
        
        renderer.renderText(`第 ${level} 关完成`, CONFIG.CANVAS.WIDTH / 2, 500, {
            size: 32,
            bold: true,
            color: '#FFFFFF',
            align: 'center'
        });
        
        renderer.renderText(`本关获得: ${levelCalories} / ${target}`, CONFIG.CANVAS.WIDTH / 2, 545, {
            size: 26,
            color: '#FFFFFF',
            align: 'center'
        });
        
        renderer.renderText(`累积卡路里: ${totalCalories}`, CONFIG.CANVAS.WIDTH / 2, 585, {
            size: 26,
            color: '#FFD700',
            align: 'center',
            bold: true,
            stroke: true,
            strokeColor: '#000000',
            strokeWidth: 2
        });
        
        // 渲染继续按钮（底部）
        this.continueButton.y = 660;
        renderer.renderButton(this.continueButton);
    }
    
    renderCelebration(renderer) {
        // 渲染快乐的老鼠（中央偏上）
        const mouseY = 320;
        const mouse = new Mouse(CONFIG.CANVAS.WIDTH / 2, mouseY);
        mouse.state = 'happy';
        mouse.render(renderer.ctx);
        
        // 渲染粒子效果（围绕老鼠）
        for (let i = 0; i < 20; i++) {
            const angle = (i / 20) * Math.PI * 2 + this.animationFrame * 0.05;
            const radius = 80 + Math.sin(this.animationFrame * 0.1 + i) * 15;
            const x = CONFIG.CANVAS.WIDTH / 2 + Math.cos(angle) * radius;
            const y = mouseY + Math.sin(angle) * radius;
            
            renderer.ctx.fillStyle = `hsl(${(i * 18 + this.animationFrame * 2) % 360}, 100%, 50%)`;
            renderer.ctx.beginPath();
            renderer.ctx.arc(x, y, 5, 0, Math.PI * 2);
            renderer.ctx.fill();
        }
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
