// 猫类

class Cat {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = CONFIG.CAT.WIDTH;
        this.height = CONFIG.CAT.HEIGHT;
        this.state = 'sleeping'; // sleeping, angry, jumping
        this.size = 60;
        this.shape = 'circle';
        this.entityType = 'cat';
        this.angerTimer = 0;
        this.animationFrame = 0;
    }
    
    // 唤醒猫
    wakeUp() {
        if (this.state === 'sleeping') {
            this.state = 'angry';
            this.angerTimer = Date.now();
        }
    }
    
    // 跳跃
    jump() {
        this.state = 'jumping';
    }
    
    // 重新入睡
    sleep() {
        this.state = 'sleeping';
        this.angerTimer = 0;
    }
    
    // 更新
    update(deltaTime) {
        this.animationFrame++;
        
        if (this.state === 'angry') {
            const elapsed = Date.now() - this.angerTimer;
            if (elapsed >= CONFIG.CAT.ANGER_DELAY) {
                this.jump();
            }
        }
    }
    
    // 渲染
    render(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        
        if (this.state === 'sleeping') {
            this.renderSleeping(ctx);
        } else if (this.state === 'angry') {
            this.renderAngry(ctx);
        } else if (this.state === 'jumping') {
            this.renderJumping(ctx);
        }
        
        ctx.restore();
    }
    
    renderSleeping(ctx) {
        // 添加阴影
        ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
        ctx.shadowBlur = 10;
        ctx.shadowOffsetX = 3;
        ctx.shadowOffsetY = 3;
        
        // 身体 - 使用渐变
        const bodyGradient = ctx.createRadialGradient(-10, -10, 10, 0, 0, this.width/2);
        bodyGradient.addColorStop(0, '#FFB84D');
        bodyGradient.addColorStop(1, '#FF8C00');
        ctx.fillStyle = bodyGradient;
        ctx.beginPath();
        ctx.ellipse(0, 0, this.width/2, this.height/2, 0, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.shadowColor = 'transparent';
        
        // 身体条纹
        ctx.strokeStyle = '#FF7F00';
        ctx.lineWidth = 3;
        for (let i = -2; i <= 2; i++) {
            ctx.beginPath();
            ctx.arc(0, 0, this.width/2 - Math.abs(i) * 5, Math.PI/4 + i * 0.3, Math.PI/2 + i * 0.3);
            ctx.stroke();
        }
        
        // 头 - 使用渐变
        const headGradient = ctx.createRadialGradient(-this.width/2, -this.height/2, 5, -this.width/3, -this.height/3, this.width/3);
        headGradient.addColorStop(0, '#FFD699');
        headGradient.addColorStop(1, '#FFB84D');
        ctx.fillStyle = headGradient;
        ctx.beginPath();
        ctx.arc(-this.width/3, -this.height/3, this.width/3, 0, Math.PI * 2);
        ctx.fill();
        
        // 耳朵外圈
        ctx.fillStyle = '#FFA500';
        ctx.beginPath();
        ctx.moveTo(-this.width/2, -this.height/2);
        ctx.lineTo(-this.width/3, -this.height - 5);
        ctx.lineTo(-this.width/6, -this.height/2);
        ctx.closePath();
        ctx.fill();
        
        ctx.beginPath();
        ctx.moveTo(0, -this.height/2);
        ctx.lineTo(this.width/6, -this.height - 5);
        ctx.lineTo(this.width/3, -this.height/2);
        ctx.closePath();
        ctx.fill();
        
        // 耳朵内圈（粉色）
        ctx.fillStyle = '#FFB6C1';
        ctx.beginPath();
        ctx.moveTo(-this.width/2.5, -this.height/2.2);
        ctx.lineTo(-this.width/3, -this.height/1.5);
        ctx.lineTo(-this.width/5, -this.height/2.2);
        ctx.closePath();
        ctx.fill();
        
        ctx.beginPath();
        ctx.moveTo(this.width/12, -this.height/2.2);
        ctx.lineTo(this.width/6, -this.height/1.5);
        ctx.lineTo(this.width/4, -this.height/2.2);
        ctx.closePath();
        ctx.fill();
        
        // 闭着的眼睛（更可爱的弧线）
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 2.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(-this.width/2.2, -this.height/3, 6, 0.2, Math.PI - 0.2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(-this.width/6, -this.height/3, 6, 0.2, Math.PI - 0.2);
        ctx.stroke();
        
        // 睫毛
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(-this.width/2.2 - 6, -this.height/3);
        ctx.lineTo(-this.width/2.2 - 8, -this.height/3 - 3);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-this.width/6 + 6, -this.height/3);
        ctx.lineTo(-this.width/6 + 8, -this.height/3 - 3);
        ctx.stroke();
        
        // 鼻子
        ctx.fillStyle = '#FF69B4';
        ctx.beginPath();
        ctx.moveTo(-this.width/3, -this.height/6);
        ctx.lineTo(-this.width/3 - 4, -this.height/6 - 5);
        ctx.lineTo(-this.width/3 + 4, -this.height/6 - 5);
        ctx.closePath();
        ctx.fill();
        
        // 胡须
        ctx.strokeStyle = '#404040';
        ctx.lineWidth = 1.5;
        ctx.lineCap = 'round';
        // 左侧
        for (let i = 0; i < 3; i++) {
            ctx.beginPath();
            ctx.moveTo(-this.width/3 - 5, -this.height/6 + i * 3);
            ctx.lineTo(-this.width/3 - 20, -this.height/6 + i * 3 - 2);
            ctx.stroke();
        }
        // 右侧
        for (let i = 0; i < 3; i++) {
            ctx.beginPath();
            ctx.moveTo(-this.width/3 + 5, -this.height/6 + i * 3);
            ctx.lineTo(-this.width/3 + 20, -this.height/6 + i * 3 - 2);
            ctx.stroke();
        }
        
        // 尾巴
        ctx.strokeStyle = '#FFA500';
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(this.width/2, this.height/4);
        ctx.bezierCurveTo(this.width, this.height/2, this.width + 10, 0, this.width + 5, -this.height/4);
        ctx.stroke();
        
        // 尾巴条纹
        ctx.strokeStyle = '#FF7F00';
        ctx.lineWidth = 2;
        for (let i = 0; i < 3; i++) {
            ctx.beginPath();
            const t = i / 3;
            const x = this.width/2 + t * (this.width/2 + 5);
            const y = this.height/4 - t * this.height/2;
            ctx.arc(x, y, 3, 0, Math.PI * 2);
            ctx.stroke();
        }
        
        // 呼噜符号（带动画）
        const bobble = Math.sin(this.animationFrame * 0.1) * 5;
        ctx.shadowColor = 'rgba(255, 255, 255, 0.5)';
        ctx.shadowBlur = 5;
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#4169E1';
        ctx.lineWidth = 2;
        ctx.font = 'bold 24px Arial';
        ctx.strokeText('Z', this.width/2, -this.height/2 + bobble);
        ctx.fillText('Z', this.width/2, -this.height/2 + bobble);
        ctx.font = 'bold 18px Arial';
        ctx.strokeText('z', this.width/2 + 20, -this.height/2 - 15 + bobble);
        ctx.fillText('z', this.width/2 + 20, -this.height/2 - 15 + bobble);
        ctx.font = 'bold 14px Arial';
        ctx.strokeText('z', this.width/2 + 32, -this.height/2 - 25 + bobble);
        ctx.fillText('z', this.width/2 + 32, -this.height/2 - 25 + bobble);
    }
    
    renderAngry(ctx) {
        // 添加阴影
        ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
        ctx.shadowBlur = 10;
        ctx.shadowOffsetX = 3;
        ctx.shadowOffsetY = 3;
        
        // 身体（站立）- 使用渐变
        const bodyGradient = ctx.createRadialGradient(-10, -10, 10, 0, 0, this.width/2);
        bodyGradient.addColorStop(0, '#FFB84D');
        bodyGradient.addColorStop(1, '#FF8C00');
        ctx.fillStyle = bodyGradient;
        ctx.beginPath();
        ctx.ellipse(0, 0, this.width/2, this.height/2, 0, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.shadowColor = 'transparent';
        
        // 身体条纹
        ctx.strokeStyle = '#FF7F00';
        ctx.lineWidth = 3;
        for (let i = -2; i <= 2; i++) {
            ctx.beginPath();
            ctx.arc(0, 0, this.width/2 - Math.abs(i) * 5, Math.PI/4 + i * 0.3, Math.PI/2 + i * 0.3);
            ctx.stroke();
        }
        
        // 头 - 使用渐变
        const headGradient = ctx.createRadialGradient(-5, -this.height/2 - 5, 5, 0, -this.height/2, this.width/3);
        headGradient.addColorStop(0, '#FFD699');
        headGradient.addColorStop(1, '#FFB84D');
        ctx.fillStyle = headGradient;
        ctx.beginPath();
        ctx.arc(0, -this.height/2, this.width/3, 0, Math.PI * 2);
        ctx.fill();
        
        // 耳朵（竖起）
        ctx.fillStyle = '#FFA500';
        ctx.beginPath();
        ctx.moveTo(-this.width/4, -this.height);
        ctx.lineTo(-this.width/6, -this.height - 25);
        ctx.lineTo(0, -this.height);
        ctx.closePath();
        ctx.fill();
        
        ctx.beginPath();
        ctx.moveTo(0, -this.height);
        ctx.lineTo(this.width/6, -this.height - 25);
        ctx.lineTo(this.width/4, -this.height);
        ctx.closePath();
        ctx.fill();
        
        // 耳朵内圈
        ctx.fillStyle = '#FFB6C1';
        ctx.beginPath();
        ctx.moveTo(-this.width/5, -this.height + 5);
        ctx.lineTo(-this.width/6, -this.height - 15);
        ctx.lineTo(-this.width/12, -this.height + 5);
        ctx.closePath();
        ctx.fill();
        
        ctx.beginPath();
        ctx.moveTo(this.width/12, -this.height + 5);
        ctx.lineTo(this.width/6, -this.height - 15);
        ctx.lineTo(this.width/5, -this.height + 5);
        ctx.closePath();
        ctx.fill();
        
        // 眼睛白色部分
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.ellipse(-this.width/6, -this.height/2, 8, 10, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(this.width/6, -this.height/2, 8, 10, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // 愤怒的眼睛（红色瞳孔）
        ctx.fillStyle = '#FF0000';
        ctx.beginPath();
        ctx.arc(-this.width/6, -this.height/2, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(this.width/6, -this.height/2, 5, 0, Math.PI * 2);
        ctx.fill();
        
        // 瞳孔
        ctx.fillStyle = '#000000';
        ctx.beginPath();
        ctx.ellipse(-this.width/6, -this.height/2, 2, 4, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(this.width/6, -this.height/2, 2, 4, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // 愤怒的眉毛
        ctx.strokeStyle = '#8B4513';
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-this.width/6 - 10, -this.height/2 - 12);
        ctx.lineTo(-this.width/6 + 5, -this.height/2 - 8);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(this.width/6 + 10, -this.height/2 - 12);
        ctx.lineTo(this.width/6 - 5, -this.height/2 - 8);
        ctx.stroke();
        
        // 鼻子
        ctx.fillStyle = '#FF69B4';
        ctx.beginPath();
        ctx.moveTo(0, -this.height/3);
        ctx.lineTo(-4, -this.height/3 - 5);
        ctx.lineTo(4, -this.height/3 - 5);
        ctx.closePath();
        ctx.fill();
        
        // 张开的嘴（更夸张）
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, -this.height/3 + 5, 12, 0.3, Math.PI - 0.3);
        ctx.stroke();
        
        // 牙齿
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.moveTo(-8, -this.height/3 + 5);
        ctx.lineTo(-6, -this.height/3 + 12);
        ctx.lineTo(-4, -this.height/3 + 5);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(4, -this.height/3 + 5);
        ctx.lineTo(6, -this.height/3 + 12);
        ctx.lineTo(8, -this.height/3 + 5);
        ctx.closePath();
        ctx.fill();
        
        // 胡须
        ctx.strokeStyle = '#404040';
        ctx.lineWidth = 1.5;
        ctx.lineCap = 'round';
        // 左侧
        for (let i = 0; i < 3; i++) {
            ctx.beginPath();
            ctx.moveTo(-5, -this.height/3 + i * 3);
            ctx.lineTo(-25, -this.height/3 + i * 3 - 5);
            ctx.stroke();
        }
        // 右侧
        for (let i = 0; i < 3; i++) {
            ctx.beginPath();
            ctx.moveTo(5, -this.height/3 + i * 3);
            ctx.lineTo(25, -this.height/3 + i * 3 - 5);
            ctx.stroke();
        }
        
        // 愤怒符号（更大更明显）
        ctx.strokeStyle = '#FF0000';
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(this.width/2 + 5, -this.height - 5);
        ctx.lineTo(this.width/2 + 15, -this.height - 15);
        ctx.moveTo(this.width/2 + 15, -this.height - 5);
        ctx.lineTo(this.width/2 + 5, -this.height - 15);
        ctx.stroke();
        
        // 额外的愤怒符号
        ctx.beginPath();
        ctx.moveTo(-this.width/2 - 5, -this.height - 5);
        ctx.lineTo(-this.width/2 - 15, -this.height - 15);
        ctx.moveTo(-this.width/2 - 15, -this.height - 5);
        ctx.lineTo(-this.width/2 - 5, -this.height - 15);
        ctx.stroke();
        
        // 尾巴（竖起表示愤怒）
        ctx.strokeStyle = '#FFA500';
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(this.width/2, this.height/4);
        ctx.bezierCurveTo(this.width/2 + 10, -this.height/4, this.width/2 + 5, -this.height/2, this.width/2, -this.height);
        ctx.stroke();
        
        // 尾巴条纹
        ctx.strokeStyle = '#FF7F00';
        ctx.lineWidth = 2;
        for (let i = 0; i < 4; i++) {
            const t = i / 4;
            const x = this.width/2 + t * 5;
            const y = this.height/4 - t * (this.height + this.height/4);
            ctx.beginPath();
            ctx.arc(x, y, 3, 0, Math.PI * 2);
            ctx.stroke();
        }
    }
    
    renderJumping(ctx) {
        // 跳跃姿态
        ctx.save();
        ctx.scale(1.2, 1.2);
        this.renderAngry(ctx);
        ctx.restore();
    }
}
