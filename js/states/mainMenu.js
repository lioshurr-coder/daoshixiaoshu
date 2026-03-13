// 游戏主菜单状态

class MainMenuState {
    constructor(gameEngine) {
        this.gameEngine = gameEngine;
        
        // 开始按钮
        this.startButton = {
            x: CONFIG.CANVAS.WIDTH / 2 - 150,
            y: 600,
            width: 300,
            height: 60,
            text: '开始游戏',
            color: '#FF6B6B',
            hoverColor: '#FF5252',
            textColor: '#FFFFFF',
            isHovered: false
        };
        
        this.setupInput();
    }
    
    setupInput() {
        // 鼠标移动检测悬停
        this.mouseMoveHandler = (x, y) => {
            this.startButton.isHovered = Utils.pointInRect(x, y, this.startButton);
        };
        
        this.gameEngine.inputSystem.onMouseMove(this.mouseMoveHandler);
        
        // 鼠标点击
        this.clickHandler = (x, y) => {
            if (Utils.pointInRect(x, y, this.startButton)) {
                this.startGame();
            }
        };
        
        this.gameEngine.inputSystem.onMouseClick(this.clickHandler);
        
        // 回车键开始游戏
        this.keyDownHandler = (key) => {
            if (key === 'Enter') {
                this.startGame();
            }
        };
        
        this.gameEngine.inputSystem.onKeyDown(this.keyDownHandler);
    }
    
    startGame() {
        // 进入昵称输入界面
        this.gameEngine.setState('nicknameInput');
    }
    
    update(deltaTime) {
        // 主菜单不需要更新逻辑
    }
    
    render(renderer) {
        const ctx = renderer.ctx;
        
        // 清空画布
        renderer.clear();
        
        // 绘制渐变背景
        const gradient = ctx.createLinearGradient(0, 0, 0, CONFIG.CANVAS.HEIGHT);
        gradient.addColorStop(0, '#667eea');
        gradient.addColorStop(1, '#764ba2');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, CONFIG.CANVAS.WIDTH, CONFIG.CANVAS.HEIGHT);
        
        // 绘制装饰性的奶酪图案
        this.drawDecorativeCheese(ctx);
        
        // 绘制标题
        ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
        ctx.shadowBlur = 10;
        ctx.shadowOffsetX = 3;
        ctx.shadowOffsetY = 3;
        
        ctx.fillStyle = '#FFD700';
        ctx.font = 'bold 72px Arial, "Microsoft YaHei"';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('🐭 盗食小鼠 🧀', CONFIG.CANVAS.WIDTH / 2, 120);
        
        ctx.restore();
        
        // 绘制副标题
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '28px Arial, "Microsoft YaHei"';
        ctx.fillText('Mouse Food Thief', CONFIG.CANVAS.WIDTH / 2, 180);
        
        // 绘制游戏介绍背景框
        const introBox = {
            x: 150,
            y: 240,
            width: CONFIG.CANVAS.WIDTH - 300,
            height: 300
        };
        
        ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
        ctx.strokeStyle = '#FFD700';
        ctx.lineWidth = 4;
        this.roundRect(ctx, introBox.x, introBox.y, introBox.width, introBox.height, 20);
        ctx.fill();
        ctx.stroke();
        
        // 绘制游戏介绍文字
        ctx.fillStyle = '#333333';
        ctx.font = '22px Arial, "Microsoft YaHei"';
        ctx.textAlign = 'left';
        
        const introText = [
            '欢迎来到盗食小鼠的世界！',
            '',
            '你是一只聪明的小老鼠，住在横梁上。每天你需要用套索',
            '捕获足够的食物来填饱肚子。房间里摆满了各种美味：奶酪、',
            '牛奶、水果和鱼肉，但也潜藏着危险——蟑螂、蜘蛛、蚂蚁',
            '会让你损失卡路里，而沉睡的猫一旦被惊醒就会吃掉你！',
            '',
            '操作方式：空格键或点击鼠标释放套索,P键暂停游戏。',
            '你有66秒的时间,准备好开始冒险了吗?'
        ];
        
        let textY = introBox.y + 40;
        introText.forEach(line => {
            ctx.fillText(line, introBox.x + 40, textY);
            textY += 30;
        });
        
        // 绘制开始按钮
        const btn = this.startButton;
        const buttonColor = btn.isHovered ? btn.hoverColor : btn.color;
        
        ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
        ctx.shadowBlur = 15;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 5;
        
        // 按钮背景
        ctx.fillStyle = buttonColor;
        this.roundRect(ctx, btn.x, btn.y, btn.width, btn.height, 30);
        ctx.fill();
        
        // 按钮边框
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 3;
        ctx.stroke();
        
        ctx.restore();
        
        // 按钮文字
        ctx.fillStyle = btn.textColor;
        ctx.font = 'bold 32px Arial, "Microsoft YaHei"';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(btn.text, btn.x + btn.width / 2, btn.y + btn.height / 2);
        
        // 绘制提示文字
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.font = '18px Arial, "Microsoft YaHei"';
        ctx.fillText('按回车键也可开始游戏', CONFIG.CANVAS.WIDTH / 2, 700);
        
        // 绘制版本信息
        ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.font = '14px Arial';
        ctx.textAlign = 'right';
        ctx.fillText('v1.0', CONFIG.CANVAS.WIDTH - 20, CONFIG.CANVAS.HEIGHT - 20);
    }
    
    // 绘制圆角矩形
    roundRect(ctx, x, y, width, height, radius) {
        ctx.beginPath();
        ctx.moveTo(x + radius, y);
        ctx.lineTo(x + width - radius, y);
        ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
        ctx.lineTo(x + width, y + height - radius);
        ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
        ctx.lineTo(x + radius, y + height);
        ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
        ctx.lineTo(x, y + radius);
        ctx.quadraticCurveTo(x, y, x + radius, y);
        ctx.closePath();
    }
    
    // 绘制装饰性的奶酪
    drawDecorativeCheese(ctx) {
        // 左上角奶酪
        this.drawCheese(ctx, 80, 80, 60, 0.3);
        
        // 右上角奶酪
        this.drawCheese(ctx, CONFIG.CANVAS.WIDTH - 80, 100, 50, 0.3);
        
        // 左下角奶酪
        this.drawCheese(ctx, 100, CONFIG.CANVAS.HEIGHT - 100, 55, 0.3);
        
        // 右下角奶酪
        this.drawCheese(ctx, CONFIG.CANVAS.WIDTH - 100, CONFIG.CANVAS.HEIGHT - 80, 65, 0.3);
    }
    
    // 绘制单个奶酪
    drawCheese(ctx, x, y, size, alpha) {
        ctx.save();
        ctx.globalAlpha = alpha;
        
        // 奶酪主体
        ctx.fillStyle = '#FFD700';
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
        
        // 奶酪孔洞
        ctx.fillStyle = '#FFA500';
        const holeSize = size * 0.2;
        ctx.beginPath();
        ctx.arc(x - size * 0.3, y - size * 0.2, holeSize, 0, Math.PI * 2);
        ctx.arc(x + size * 0.2, y - size * 0.3, holeSize * 0.8, 0, Math.PI * 2);
        ctx.arc(x + size * 0.1, y + size * 0.3, holeSize * 1.2, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
    }
    
    cleanup() {
        // 清理输入监听器
        if (this.mouseMoveHandler) {
            this.gameEngine.inputSystem.removeMouseMoveCallback(this.mouseMoveHandler);
        }
        if (this.clickHandler) {
            this.gameEngine.inputSystem.removeMouseClickCallback(this.clickHandler);
        }
        if (this.keyDownHandler) {
            this.gameEngine.inputSystem.removeKeyDownCallback(this.keyDownHandler);
        }
    }
}
