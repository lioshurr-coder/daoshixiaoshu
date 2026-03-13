// 渲染系统

class RenderSystem {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
    }
    
    // 清屏
    clear() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
    
    // 渲染背景
    renderBackground() {
        // 天空/墙壁
        const gradient = this.ctx.createLinearGradient(0, 0, 0, CONFIG.CANVAS.HEIGHT);
        gradient.addColorStop(0, '#87CEEB');
        gradient.addColorStop(1, '#E0F6FF');
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, CONFIG.CANVAS.WIDTH, CONFIG.SCENE.GROUND_Y);
        
        // 地面
        this.ctx.fillStyle = '#8B7355';
        this.ctx.fillRect(0, CONFIG.SCENE.GROUND_Y, CONFIG.CANVAS.WIDTH, CONFIG.SCENE.GROUND_HEIGHT);
        
        // 横梁
        this.ctx.fillStyle = '#654321';
        this.ctx.fillRect(0, CONFIG.SCENE.BEAM_Y, CONFIG.CANVAS.WIDTH, CONFIG.SCENE.BEAM_HEIGHT);
    }
    
    // 渲染家具
    renderFurniture() {
        for (const furniture of CONFIG.FURNITURE) {
            this.ctx.fillStyle = furniture.color;
            this.ctx.fillRect(furniture.x, furniture.y, furniture.width, furniture.height);
            
            // 添加边框
            this.ctx.strokeStyle = '#000000';
            this.ctx.lineWidth = 2;
            this.ctx.strokeRect(furniture.x, furniture.y, furniture.width, furniture.height);
            
            // 添加家具细节
            if (furniture.type === 'fridge') {
                // 冰箱门把手
                this.ctx.fillStyle = '#808080';
                this.ctx.fillRect(furniture.x + furniture.width - 10, furniture.y + furniture.height / 2 - 20, 5, 40);
            } else if (furniture.type === 'tv') {
                // 电视屏幕
                this.ctx.fillStyle = '#1E90FF';
                this.ctx.fillRect(furniture.x + 5, furniture.y + 5, furniture.width - 10, furniture.height - 10);
            }
        }
    }
    
    // 渲染UI - 左侧信息框（卡路里+道具），右侧时间和关卡
    renderUI(uiData) {
        this.ctx.save();
        
        // === 左侧信息框 ===
        const infoBoxX = 10;
        const infoBoxY = 10;
        const infoBoxWidth = 200;
        let infoBoxHeight = 105; // 基础高度（增加目标卡路里显示）
        
        // 计算道具数量，调整信息框高度
        let itemCount = 0;
        if (uiData.inventory) {
            for (const [item, count] of Object.entries(uiData.inventory)) {
                if (count > 0) {
                    itemCount++;
                }
            }
        }
        
        // 如果有道具，增加道具区域高度
        if (itemCount > 0) {
            infoBoxHeight += 35 + (itemCount * 28); // 标题35 + 每个道具28像素
        }
        
        // 绘制信息框背景（半透明）
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        this.ctx.fillRect(infoBoxX, infoBoxY, infoBoxWidth, infoBoxHeight);
        
        // 绘制信息框边框
        this.ctx.strokeStyle = '#FFD700';
        this.ctx.lineWidth = 2;
        this.ctx.strokeRect(infoBoxX, infoBoxY, infoBoxWidth, infoBoxHeight);
        
        // 绘制卡路里信息
        this.ctx.fillStyle = '#FFD700';
        this.ctx.font = 'bold 20px Arial, "Microsoft YaHei"';
        this.ctx.textAlign = 'left';
        this.ctx.textBaseline = 'top';
        this.ctx.fillText('💰 卡路里', infoBoxX + 10, infoBoxY + 10);
        
        this.ctx.fillStyle = '#FFFFFF';
        this.ctx.font = 'bold 24px Arial';
        this.ctx.fillText(uiData.currentCalories, infoBoxX + 10, infoBoxY + 38);
        
        // 绘制目标卡路里
        this.ctx.fillStyle = '#FFD700';
        this.ctx.font = 'bold 16px Arial, "Microsoft YaHei"';
        this.ctx.fillText('🎯 目标', infoBoxX + 10, infoBoxY + 68);
        
        this.ctx.fillStyle = '#00FF00';
        this.ctx.font = 'bold 18px Arial';
        this.ctx.fillText(uiData.targetCalories, infoBoxX + 10, infoBoxY + 88);
        
        // 绘制道具列表
        if (uiData.inventory && itemCount > 0) {
            const itemStartY = infoBoxY + 115;
            this.ctx.fillStyle = '#FFD700';
            this.ctx.font = 'bold 18px Arial, "Microsoft YaHei"';
            this.ctx.fillText('🎒 道具', infoBoxX + 10, itemStartY);
            
            let y = itemStartY + 25;
            for (const [item, count] of Object.entries(uiData.inventory)) {
                if (count > 0) {
                    const itemName = ITEM_CONFIGS[item]?.name || item;
                    this.ctx.fillStyle = '#FFFFFF';
                    this.ctx.font = '16px Arial, "Microsoft YaHei"';
                    this.ctx.fillText(`${itemName} x${count}`, infoBoxX + 15, y);
                    y += 28;
                }
            }
        }
        
        // === 右侧信息框（时间和关卡）===
        const rightBoxX = CONFIG.CANVAS.WIDTH - 210;
        const rightBoxY = 10;
        const rightBoxWidth = 200;
        const rightBoxHeight = 110;
        
        // 绘制右侧信息框背景
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        this.ctx.fillRect(rightBoxX, rightBoxY, rightBoxWidth, rightBoxHeight);
        
        // 绘制右侧信息框边框
        this.ctx.strokeStyle = '#FFD700';
        this.ctx.lineWidth = 2;
        this.ctx.strokeRect(rightBoxX, rightBoxY, rightBoxWidth, rightBoxHeight);
        
        // 绘制时间信息
        this.ctx.fillStyle = '#FFD700';
        this.ctx.font = 'bold 20px Arial, "Microsoft YaHei"';
        this.ctx.textAlign = 'left';
        this.ctx.fillText('⏰ 时间', rightBoxX + 10, rightBoxY + 10);
        
        this.ctx.fillStyle = '#FFFFFF';
        this.ctx.font = 'bold 24px Arial';
        this.ctx.fillText(`${uiData.remainingTime}秒`, rightBoxX + 10, rightBoxY + 38);
        
        // 绘制关卡信息
        if (uiData.level) {
            this.ctx.fillStyle = '#FFD700';
            this.ctx.font = 'bold 18px Arial, "Microsoft YaHei"';
            this.ctx.fillText(`🎮 第 ${uiData.level} 关`, rightBoxX + 10, rightBoxY + 75);
        }
        
        this.ctx.restore();
    }
    
    // 渲染按钮
    renderButton(button) {
        this.ctx.save();
        
        // 按钮背景
        this.ctx.fillStyle = button.color || '#4CAF50';
        this.ctx.fillRect(button.x, button.y, button.width, button.height);
        
        // 按钮边框
        this.ctx.strokeStyle = '#000000';
        this.ctx.lineWidth = 3;
        this.ctx.strokeRect(button.x, button.y, button.width, button.height);
        
        // 按钮文字
        this.ctx.fillStyle = '#FFFFFF';
        this.ctx.font = `bold ${button.fontSize || 20}px Arial`;
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText(button.text, button.x + button.width / 2, button.y + button.height / 2);
        
        this.ctx.restore();
    }
    
    // 渲染文本
    renderText(text, x, y, options = {}) {
        this.ctx.save();
        
        this.ctx.fillStyle = options.color || '#000000';
        this.ctx.font = `${options.bold ? 'bold ' : ''}${options.size || 20}px ${options.font || 'Arial'}`;
        this.ctx.textAlign = options.align || 'left';
        this.ctx.textBaseline = options.baseline || 'top';
        
        if (options.stroke) {
            this.ctx.strokeStyle = options.strokeColor || '#FFFFFF';
            this.ctx.lineWidth = options.strokeWidth || 3;
            this.ctx.strokeText(text, x, y);
        }
        
        this.ctx.fillText(text, x, y);
        
        this.ctx.restore();
    }
    
    // 渲染输入框
    renderInputBox(inputBox) {
        this.ctx.save();
        
        // 输入框背景
        this.ctx.fillStyle = '#FFFFFF';
        this.ctx.fillRect(inputBox.x, inputBox.y, inputBox.width, inputBox.height);
        
        // 输入框边框
        this.ctx.strokeStyle = inputBox.focused ? '#4CAF50' : '#000000';
        this.ctx.lineWidth = 3;
        this.ctx.strokeRect(inputBox.x, inputBox.y, inputBox.width, inputBox.height);
        
        // 输入文本 - 支持中文
        this.ctx.fillStyle = '#000000';
        this.ctx.font = '24px "Microsoft YaHei", "PingFang SC", "Hiragino Sans GB", Arial, sans-serif';
        this.ctx.textAlign = 'left';
        this.ctx.textBaseline = 'middle';
        
        // 如果文本为空，显示占位符
        if (!inputBox.value) {
            this.ctx.fillStyle = '#999999';
            this.ctx.fillText('请输入昵称...', inputBox.x + 10, inputBox.y + inputBox.height / 2);
        } else {
            this.ctx.fillStyle = '#000000';
            this.ctx.fillText(inputBox.value, inputBox.x + 10, inputBox.y + inputBox.height / 2);
        }
        
        // 光标
        if (inputBox.focused && Math.floor(Date.now() / 500) % 2 === 0) {
            const textWidth = this.ctx.measureText(inputBox.value || '').width;
            this.ctx.fillStyle = '#000000';
            this.ctx.fillRect(inputBox.x + 10 + textWidth, inputBox.y + 10, 2, inputBox.height - 20);
        }
        
        this.ctx.restore();
    }
}
