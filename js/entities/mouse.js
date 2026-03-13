// 小老鼠类

class Mouse {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.state = 'idle'; // idle, happy, dead
        this.animationFrame = 0;
    }
    
    // 播放动画
    playAnimation(animationType) {
        this.state = animationType;
        this.animationFrame = 0;
    }
    
    // 更新
    update(deltaTime) {
        this.animationFrame++;
    }
    
    // 渲染
    render(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        
        if (this.state === 'idle') {
            this.renderIdle(ctx);
        } else if (this.state === 'happy') {
            this.renderHappy(ctx);
        } else if (this.state === 'dead') {
            this.renderDead(ctx);
        }
        
        ctx.restore();
    }
    
    renderIdle(ctx) {
        // 添加阴影
        ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
        ctx.shadowBlur = 8;
        ctx.shadowOffsetX = 2;
        ctx.shadowOffsetY = 2;
        
        // 身体 - 使用渐变
        const bodyGradient = ctx.createRadialGradient(-5, -5, 5, 0, 0, 25);
        bodyGradient.addColorStop(0, '#B8B8B8');
        bodyGradient.addColorStop(1, '#707070');
        ctx.fillStyle = bodyGradient;
        ctx.beginPath();
        ctx.ellipse(0, 0, 25, 20, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // 身体轮廓
        ctx.shadowColor = 'transparent';
        ctx.strokeStyle = '#505050';
        ctx.lineWidth = 1;
        ctx.stroke();
        
        // 头 - 使用渐变
        const headGradient = ctx.createRadialGradient(-18, -15, 5, -15, -10, 15);
        headGradient.addColorStop(0, '#D0D0D0');
        headGradient.addColorStop(1, '#909090');
        ctx.fillStyle = headGradient;
        ctx.beginPath();
        ctx.arc(-15, -10, 15, 0, Math.PI * 2);
        ctx.fill();
        
        // 头部轮廓
        ctx.strokeStyle = '#606060';
        ctx.lineWidth = 1;
        ctx.stroke();
        
        // 耳朵外圈
        ctx.fillStyle = '#909090';
        ctx.beginPath();
        ctx.arc(-20, -20, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(-10, -22, 8, 0, Math.PI * 2);
        ctx.fill();
        
        // 耳朵内圈（粉色）
        ctx.fillStyle = '#FFB6C1';
        ctx.beginPath();
        ctx.arc(-20, -20, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(-10, -22, 5, 0, Math.PI * 2);
        ctx.fill();
        
        // 眼睛白色部分
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(-18, -12, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(-12, -12, 4, 0, Math.PI * 2);
        ctx.fill();
        
        // 眼睛黑色瞳孔
        ctx.fillStyle = '#000000';
        ctx.beginPath();
        ctx.arc(-18, -12, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(-12, -12, 2.5, 0, Math.PI * 2);
        ctx.fill();
        
        // 眼睛高光
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(-17, -13, 1, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(-11, -13, 1, 0, Math.PI * 2);
        ctx.fill();
        
        // 鼻子
        ctx.fillStyle = '#FF69B4';
        ctx.beginPath();
        ctx.arc(-15, -6, 3, 0, Math.PI * 2);
        ctx.fill();
        
        // 鼻子高光
        ctx.fillStyle = '#FFB6C1';
        ctx.beginPath();
        ctx.arc(-14, -7, 1, 0, Math.PI * 2);
        ctx.fill();
        
        // 胡须
        ctx.strokeStyle = '#404040';
        ctx.lineWidth = 1;
        // 左侧胡须
        ctx.beginPath();
        ctx.moveTo(-15, -8);
        ctx.lineTo(-28, -10);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-15, -6);
        ctx.lineTo(-28, -6);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-15, -4);
        ctx.lineTo(-28, -2);
        ctx.stroke();
        // 右侧胡须
        ctx.beginPath();
        ctx.moveTo(-15, -8);
        ctx.lineTo(-2, -10);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-15, -6);
        ctx.lineTo(-2, -6);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-15, -4);
        ctx.lineTo(-2, -2);
        ctx.stroke();
        
        // 尾巴 - 更自然的曲线
        ctx.strokeStyle = '#808080';
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(20, 0);
        ctx.bezierCurveTo(28, -8, 32, -5, 38, 2);
        ctx.stroke();
        
        // 尾巴高光
        ctx.strokeStyle = '#A0A0A0';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(20, -1);
        ctx.bezierCurveTo(28, -9, 32, -6, 38, 1);
        ctx.stroke();
        
        // 小爪子
        ctx.fillStyle = '#FFB6C1';
        ctx.beginPath();
        ctx.arc(-8, 15, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(8, 15, 3, 0, Math.PI * 2);
        ctx.fill();
    }
    
    renderHappy(ctx) {
        this.renderIdle(ctx);
        
        // 添加笑脸（嘴巴）
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(-15, -3, 6, 0.2, Math.PI - 0.2);
        ctx.stroke();
        
        // 开心的眼睛（眯眼）
        ctx.fillStyle = '#000000';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(-18, -12, 3, 0, Math.PI);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(-12, -12, 3, 0, Math.PI);
        ctx.stroke();
        
        // 腮红
        ctx.fillStyle = 'rgba(255, 182, 193, 0.5)';
        ctx.beginPath();
        ctx.ellipse(-23, -8, 4, 3, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(-7, -8, 4, 3, 0, 0, Math.PI * 2);
        ctx.fill();
    }
    
    renderDead(ctx) {
        // 躺倒的老鼠
        ctx.save();
        ctx.rotate(Math.PI / 2);
        this.renderIdle(ctx);
        ctx.restore();
        
        // X眼睛
        ctx.strokeStyle = '#FF0000';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-20, -14);
        ctx.lineTo(-16, -10);
        ctx.moveTo(-16, -14);
        ctx.lineTo(-20, -10);
        ctx.moveTo(-14, -14);
        ctx.lineTo(-10, -10);
        ctx.moveTo(-10, -14);
        ctx.lineTo(-14, -10);
        ctx.stroke();
    }
}
