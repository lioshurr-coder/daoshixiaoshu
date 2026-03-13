// 游戏完成状态

class GameCompleteState {
    constructor(gameEngine) {
        this.gameEngine = gameEngine;
        this.animationFrame = 0;
        
        this.restartButton = {
            x: CONFIG.CANVAS.WIDTH / 2 - 100,
            y: CONFIG.CANVAS.HEIGHT / 2 + 150,
            width: 200,
            height: 60,
            text: '重新开始',
            color: '#4CAF50'
        };
        
        this.setupInput();
    }
    
    setupInput() {
        this.clickHandler = (x, y) => {
            if (Utils.pointInRect(x, y, this.restartButton)) {
                this.restart();
            }
        };
        
        this.gameEngine.inputSystem.onMouseClick(this.clickHandler);
        
        this.keyDownHandler = (key) => {
            if (key === 'Enter') {
                this.restart();
            }
        };
        
        this.gameEngine.inputSystem.onKeyDown(this.keyDownHandler);
    }
    
    restart() {
        // 完全重置游戏状态
        this.gameEngine.scoreManager = new ScoreManager();
        this.gameEngine.levelManager = new LevelManager();
        this.gameEngine.shopManager = new ShopManager();
        this.gameEngine.itemManager = new ItemManager();
        this.gameEngine.setState('nicknameInput');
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
        
        // 渲染烟花效果
        this.renderFireworks(renderer);
        
        // 渲染祝贺文字
        renderer.renderText('恭喜通关！', CONFIG.CANVAS.WIDTH / 2, 150, {
            size: 70,
            bold: true,
            color: '#FFFFFF',
            align: 'center',
            stroke: true,
            strokeColor: '#FF6347',
            strokeWidth: 6
        });
        
        // 渲染玩家昵称
        renderer.renderText(`${this.gameEngine.playerNickname}`, CONFIG.CANVAS.WIDTH / 2, 250, {
            size: 40,
            bold: true,
            color: '#FFFFFF',
            align: 'center',
            stroke: true,
            strokeColor: '#000000',
            strokeWidth: 3
        });
        
        renderer.renderText('成功完成所有关卡！', CONFIG.CANVAS.WIDTH / 2, 310, {
            size: 30,
            color: '#FFFFFF',
            align: 'center'
        });
        
        // 渲染最终卡路里
        const finalCalories = this.gameEngine.scoreManager.getCurrentCalories();
        renderer.renderText(`最终卡路里: ${finalCalories}`, CONFIG.CANVAS.WIDTH / 2, 370, {
            size: 28,
            color: '#FFFFFF',
            align: 'center'
        });
        
        // 渲染快乐的老鼠
        const mouse = new Mouse(CONFIG.CANVAS.WIDTH / 2, CONFIG.CANVAS.HEIGHT / 2 + 50);
        mouse.state = 'happy';
        mouse.render(renderer.ctx);
        
        // 渲染重新开始按钮
        renderer.renderButton(this.restartButton);
    }
    
    renderFireworks(renderer) {
        const ctx = renderer.ctx;
        
        for (let i = 0; i < 5; i++) {
            const centerX = 200 + i * 200;
            const centerY = 400 + Math.sin(this.animationFrame * 0.05 + i) * 50;
            const radius = 50 + Math.sin(this.animationFrame * 0.1 + i) * 30;
            
            for (let j = 0; j < 12; j++) {
                const angle = (j / 12) * Math.PI * 2;
                const x = centerX + Math.cos(angle) * radius;
                const y = centerY + Math.sin(angle) * radius;
                
                ctx.fillStyle = `hsl(${(i * 72 + j * 30 + this.animationFrame * 3) % 360}, 100%, 50%)`;
                ctx.beginPath();
                ctx.arc(x, y, 4, 0, Math.PI * 2);
                ctx.fill();
            }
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
