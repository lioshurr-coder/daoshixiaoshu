// 商店状态

class ShopState {
    constructor(gameEngine) {
        this.gameEngine = gameEngine;
        // 确保商店道具已生成（第一次调用会生成，后续调用返回现有列表）
        this.gameEngine.shopManager.generateShopItems();
        this.animationFrame = 0;
        
        this.startButton = {
            x: CONFIG.CANVAS.WIDTH / 2 - 100,
            y: CONFIG.CANVAS.HEIGHT - 100,
            width: 200,
            height: 60,
            text: '开始盗食',
            color: '#4CAF50',
            fontSize: 24
        };
        
        this.itemButtons = [];
        this.createItemButtons();
        this.setupInput();
        
        // 播放店主语音
        this.gameEngine.audioSystem.playSound('shopkeeper');
    }
    
    createItemButtons() {
        const startX = 200;
        const startY = 300;
        const spacing = 150;
        
        // 只为当前可用的道具创建按钮
        const availableItems = this.gameEngine.shopManager.getAvailableItems();
        
        for (let i = 0; i < availableItems.length; i++) {
            const item = availableItems[i];
            const x = startX + (i % 2) * (CONFIG.CANVAS.WIDTH - 400) / 2;
            const y = startY + Math.floor(i / 2) * spacing;
            
            this.itemButtons.push({
                x: x,
                y: y,
                width: 300,
                height: 120,
                item: item,
                color: '#2196F3'
            });
        }
    }
    
    setupInput() {
        this.clickHandler = (x, y) => {
            // 检查开始按钮
            if (Utils.pointInRect(x, y, this.startButton)) {
                this.startLevel();
                return;
            }
            
            // 检查道具按钮
            for (const button of this.itemButtons) {
                if (Utils.pointInRect(x, y, button)) {
                    this.purchaseItem(button.item);
                    break;
                }
            }
        };
        
        this.gameEngine.inputSystem.onMouseClick(this.clickHandler);
        
        this.keyDownHandler = (key) => {
            if (key === 'Enter') {
                this.startLevel();
            }
        };
        
        this.gameEngine.inputSystem.onKeyDown(this.keyDownHandler);
    }
    
    purchaseItem(item) {
        const result = this.gameEngine.shopManager.purchaseItem(
            item.type,
            this.gameEngine.scoreManager.getCurrentCalories()
        );
        
        if (result.success) {
            this.gameEngine.scoreManager.subtractCalories(result.cost);
            this.gameEngine.itemManager.addItem(item.type);
            
            // 重新生成按钮列表（移除已购买的道具）
            this.itemButtons = [];
            this.createItemButtons();
        } else {
            // 显示错误消息（简化处理）
            console.log(result.message);
        }
    }
    
    startLevel() {
        // 进入下一关
        this.gameEngine.levelManager.nextLevel();
        this.gameEngine.setState('levelPlaying');
    }
    
    update(deltaTime) {
        this.animationFrame++;
    }
    
    render(renderer) {
        renderer.clear();
        
        // 渲染背景
        const gradient = renderer.ctx.createLinearGradient(0, 0, 0, CONFIG.CANVAS.HEIGHT);
        gradient.addColorStop(0, '#8B4513');
        gradient.addColorStop(1, '#D2691E');
        renderer.ctx.fillStyle = gradient;
        renderer.ctx.fillRect(0, 0, CONFIG.CANVAS.WIDTH, CONFIG.CANVAS.HEIGHT);
        
        // 渲染标题
        renderer.renderText('松鼠商店', CONFIG.CANVAS.WIDTH / 2, 80, {
            size: 50,
            bold: true,
            color: '#FFFFFF',
            align: 'center',
            stroke: true,
            strokeColor: '#000000',
            strokeWidth: 4
        });
        
        // 渲染店主对话
        const bobble = Math.sin(this.animationFrame * 0.1) * 5;
        renderer.renderText('走过路过不要错过！', CONFIG.CANVAS.WIDTH / 2, 150 + bobble, {
            size: 24,
            color: '#FFD700',
            align: 'center',
            stroke: true,
            strokeColor: '#000000',
            strokeWidth: 2
        });
        
        // 渲染松鼠店主
        this.renderSquirrel(renderer, CONFIG.CANVAS.WIDTH / 2, 200);
        
        // 渲染当前卡路里
        renderer.renderText(`当前卡路里: ${this.gameEngine.scoreManager.getCurrentCalories()}`, 
            CONFIG.CANVAS.WIDTH / 2, 250, {
            size: 20,
            color: '#FFFFFF',
            align: 'center'
        });
        
        // 渲染道具按钮
        for (const button of this.itemButtons) {
            this.renderItemButton(renderer, button);
        }
        
        // 渲染开始按钮
        renderer.renderButton(this.startButton);
    }
    
    renderSquirrel(renderer, x, y) {
        const ctx = renderer.ctx;
        ctx.save();
        ctx.translate(x, y);
        
        // 身体
        ctx.fillStyle = '#8B4513';
        ctx.beginPath();
        ctx.ellipse(0, 0, 30, 40, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // 头
        ctx.fillStyle = '#A0522D';
        ctx.beginPath();
        ctx.arc(0, -30, 25, 0, Math.PI * 2);
        ctx.fill();
        
        // 耳朵
        ctx.fillStyle = '#8B4513';
        ctx.beginPath();
        ctx.moveTo(-15, -45);
        ctx.lineTo(-10, -60);
        ctx.lineTo(-5, -45);
        ctx.closePath();
        ctx.fill();
        
        ctx.beginPath();
        ctx.moveTo(5, -45);
        ctx.lineTo(10, -60);
        ctx.lineTo(15, -45);
        ctx.closePath();
        ctx.fill();
        
        // 眼睛
        ctx.fillStyle = '#000000';
        ctx.beginPath();
        ctx.arc(-8, -32, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(8, -32, 3, 0, Math.PI * 2);
        ctx.fill();
        
        // 大尾巴
        ctx.fillStyle = '#8B4513';
        ctx.beginPath();
        ctx.arc(0, 20, 40, 0, Math.PI);
        ctx.fill();
        
        ctx.restore();
    }
    
    renderItemButton(renderer, button) {
        const ctx = renderer.ctx;
        const item = button.item;
        
        // 按钮背景
        ctx.fillStyle = button.color;
        ctx.fillRect(button.x, button.y, button.width, button.height);
        
        // 按钮边框
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 3;
        ctx.strokeRect(button.x, button.y, button.width, button.height);
        
        // 道具名称
        renderer.renderText(item.name, button.x + button.width / 2, button.y + 20, {
            size: 22,
            bold: true,
            color: '#FFFFFF',
            align: 'center'
        });
        
        // 道具描述
        renderer.renderText(item.description, button.x + button.width / 2, button.y + 50, {
            size: 16,
            color: '#FFFFFF',
            align: 'center'
        });
        
        // 价格
        renderer.renderText(`${item.price} 卡路里`, button.x + button.width / 2, button.y + 80, {
            size: 18,
            bold: true,
            color: '#FFD700',
            align: 'center'
        });
        
        // 已拥有数量
        const count = this.gameEngine.itemManager.getItemCount(item.type);
        if (count > 0) {
            renderer.renderText(`拥有: ${count}`, button.x + button.width - 50, button.y + 15, {
                size: 14,
                color: '#00FF00',
                align: 'center'
            });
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
