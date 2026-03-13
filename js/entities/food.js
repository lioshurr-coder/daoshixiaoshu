// 食物类

class Food {
    constructor(type, x, y) {
        this.type = type;
        this.x = x;
        this.y = y;
        this.config = FOOD_TYPES[type];
        this.calories = this.config.calories;
        this.retractTime = this.config.retractTime;
        this.size = this.config.size;
        this.color = this.config.color;
        this.shape = 'circle';
        this.entityType = 'food';
    }
    
    // 渲染食物
    render(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        
        // 根据食物类型渲染不同形状
        if (this.type.includes('Cheese')) {
            this.renderCheese(ctx);
        } else if (this.type === 'milk') {
            this.renderMilk(ctx);
        } else if (this.type === 'peanut') {
            this.renderPeanut(ctx);
        } else if (this.type === 'apple') {
            this.renderApple(ctx);
        } else if (this.type === 'strawberry') {
            this.renderStrawberry(ctx);
        } else if (this.type === 'fish') {
            this.renderFish(ctx);
        } else if (this.type === 'chocolate') {
            this.renderChocolate(ctx);
        }
        
        ctx.restore();
    }
    
    renderCheese(ctx) {
        // 添加阴影
        ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
        ctx.shadowBlur = 5;
        ctx.shadowOffsetX = 2;
        ctx.shadowOffsetY = 2;
        
        // 奶酪三角形 - 使用渐变
        const gradient = ctx.createLinearGradient(-this.size/2, 0, this.size/2, 0);
        gradient.addColorStop(0, '#FFE66D');
        gradient.addColorStop(0.5, this.color);
        gradient.addColorStop(1, '#FFD700');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.moveTo(-this.size/2, this.size/2);
        ctx.lineTo(this.size/2, this.size/2);
        ctx.lineTo(0, -this.size/2);
        ctx.closePath();
        ctx.fill();
        
        ctx.shadowColor = 'transparent';
        
        // 奶酪边缘高光
        ctx.strokeStyle = '#FFFACD';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-this.size/2 + 3, this.size/2 - 3);
        ctx.lineTo(0, -this.size/2 + 5);
        ctx.stroke();
        
        // 奶酪孔（更自然的分布）
        ctx.fillStyle = '#FFA500';
        const holes = [
            {x: -this.size/6, y: this.size/6, r: this.size/10},
            {x: this.size/8, y: this.size/8, r: this.size/12},
            {x: 0, y: -this.size/6, r: this.size/9},
            {x: -this.size/4, y: -this.size/8, r: this.size/11}
        ];
        
        for (const hole of holes) {
            ctx.beginPath();
            ctx.arc(hole.x, hole.y, hole.r, 0, Math.PI * 2);
            ctx.fill();
            
            // 孔的阴影效果
            ctx.fillStyle = 'rgba(255, 140, 0, 0.5)';
            ctx.beginPath();
            ctx.arc(hole.x + 1, hole.y + 1, hole.r * 0.7, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#FFA500';
        }
    }
    
    renderMilk(ctx) {
        // 添加阴影
        ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
        ctx.shadowBlur = 5;
        ctx.shadowOffsetX = 2;
        ctx.shadowOffsetY = 2;
        
        // 牛奶盒主体 - 使用渐变
        const gradient = ctx.createLinearGradient(-this.size/2, -this.size/2, this.size/2, this.size/2);
        gradient.addColorStop(0, '#FFFFFF');
        gradient.addColorStop(0.5, this.color);
        gradient.addColorStop(1, '#E8E8E8');
        ctx.fillStyle = gradient;
        ctx.fillRect(-this.size/2, -this.size/2, this.size, this.size);
        
        ctx.shadowColor = 'transparent';
        
        // 牛奶盒边框
        ctx.strokeStyle = '#D3D3D3';
        ctx.lineWidth = 2;
        ctx.strokeRect(-this.size/2, -this.size/2, this.size, this.size);
        
        // 标签背景
        ctx.fillStyle = '#4169E1';
        ctx.fillRect(-this.size/3, -this.size/4, this.size*2/3, this.size/2);
        
        // 标签边框
        ctx.strokeStyle = '#1E3A8A';
        ctx.lineWidth = 1;
        ctx.strokeRect(-this.size/3, -this.size/4, this.size*2/3, this.size/2);
        
        // 牛奶文字
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${this.size/4}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('牛奶', 0, 0);
        
        // 牛奶滴图案
        ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
        ctx.beginPath();
        ctx.arc(-this.size/4, -this.size/3, this.size/12, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(-this.size/4, -this.size/3 + this.size/10, this.size/15, this.size/12, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // 盒子顶部折痕
        ctx.strokeStyle = '#C0C0C0';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-this.size/2, -this.size/2);
        ctx.lineTo(0, -this.size/2 - this.size/8);
        ctx.lineTo(this.size/2, -this.size/2);
        ctx.stroke();
    }
    
    renderPeanut(ctx) {
        // 添加阴影
        ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
        ctx.shadowBlur = 5;
        ctx.shadowOffsetX = 2;
        ctx.shadowOffsetY = 2;
        
        // 花生左半部分 - 使用渐变
        const leftGradient = ctx.createRadialGradient(-this.size/4 - this.size/12, -this.size/12, this.size/12, -this.size/4, 0, this.size/3);
        leftGradient.addColorStop(0, '#F5DEB3');
        leftGradient.addColorStop(0.7, this.color);
        leftGradient.addColorStop(1, '#D2691E');
        ctx.fillStyle = leftGradient;
        ctx.beginPath();
        ctx.ellipse(-this.size/4, 0, this.size/3, this.size/2, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // 花生右半部分
        const rightGradient = ctx.createRadialGradient(this.size/4 - this.size/12, -this.size/12, this.size/12, this.size/4, 0, this.size/3);
        rightGradient.addColorStop(0, '#F5DEB3');
        rightGradient.addColorStop(0.7, this.color);
        rightGradient.addColorStop(1, '#D2691E');
        ctx.fillStyle = rightGradient;
        ctx.beginPath();
        ctx.ellipse(this.size/4, 0, this.size/3, this.size/2, 0, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.shadowColor = 'transparent';
        
        // 花生中间连接部分
        ctx.fillStyle = this.color;
        ctx.fillRect(-this.size/8, -this.size/4, this.size/4, this.size/2);
        
        // 花生纹理线条
        ctx.strokeStyle = '#CD853F';
        ctx.lineWidth = 1;
        // 左半部分纹理
        for (let i = 0; i < 4; i++) {
            const angle = (i / 4) * Math.PI * 2;
            const x1 = -this.size/4 + Math.cos(angle) * this.size/6;
            const y1 = Math.sin(angle) * this.size/3;
            const x2 = -this.size/4 + Math.cos(angle) * this.size/4;
            const y2 = Math.sin(angle) * this.size/4;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
        }
        // 右半部分纹理
        for (let i = 0; i < 4; i++) {
            const angle = (i / 4) * Math.PI * 2;
            const x1 = this.size/4 + Math.cos(angle) * this.size/6;
            const y1 = Math.sin(angle) * this.size/3;
            const x2 = this.size/4 + Math.cos(angle) * this.size/4;
            const y2 = Math.sin(angle) * this.size/4;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
        }
        
        // 花生壳的裂纹
        ctx.strokeStyle = '#8B4513';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(-this.size/4, -this.size/2);
        ctx.bezierCurveTo(-this.size/6, -this.size/3, -this.size/6, this.size/3, -this.size/4, this.size/2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(this.size/4, -this.size/2);
        ctx.bezierCurveTo(this.size/6, -this.size/3, this.size/6, this.size/3, this.size/4, this.size/2);
        ctx.stroke();
    }
    
    renderApple(ctx) {
        // 添加阴影
        ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
        ctx.shadowBlur = 5;
        ctx.shadowOffsetX = 2;
        ctx.shadowOffsetY = 2;
        
        // 苹果主体 - 使用渐变
        const gradient = ctx.createRadialGradient(-this.size/4, -this.size/4, this.size/8, 0, 0, this.size/2);
        gradient.addColorStop(0, '#FF6B6B');
        gradient.addColorStop(0.7, this.color);
        gradient.addColorStop(1, '#CC0000');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(0, 0, this.size/2, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.shadowColor = 'transparent';
        
        // 苹果顶部凹陷
        ctx.fillStyle = '#8B4513';
        ctx.beginPath();
        ctx.ellipse(0, -this.size/2, this.size/8, this.size/12, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // 苹果茎
        ctx.strokeStyle = '#654321';
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(0, -this.size/2);
        ctx.lineTo(this.size/8, -this.size/2 - this.size/4);
        ctx.stroke();
        
        // 叶子
        ctx.fillStyle = '#228B22';
        ctx.beginPath();
        ctx.ellipse(this.size/4, -this.size/2 - this.size/6, this.size/4, this.size/6, Math.PI/4, 0, Math.PI * 2);
        ctx.fill();
        
        // 叶子纹理
        ctx.strokeStyle = '#1a6b1a';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(this.size/4, -this.size/2 - this.size/6 - this.size/8);
        ctx.lineTo(this.size/4, -this.size/2 - this.size/6 + this.size/8);
        ctx.stroke();
        
        // 高光
        ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.beginPath();
        ctx.ellipse(-this.size/4, -this.size/4, this.size/6, this.size/4, -Math.PI/4, 0, Math.PI * 2);
        ctx.fill();
    }
    
    renderStrawberry(ctx) {
        // 添加阴影
        ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
        ctx.shadowBlur = 5;
        ctx.shadowOffsetX = 2;
        ctx.shadowOffsetY = 2;
        
        // 草莓主体 - 使用渐变
        const gradient = ctx.createRadialGradient(-this.size/4, -this.size/4, this.size/8, 0, 0, this.size/2);
        gradient.addColorStop(0, '#FF6B9D');
        gradient.addColorStop(0.7, this.color);
        gradient.addColorStop(1, '#C41E3A');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.moveTo(0, -this.size/2);
        ctx.bezierCurveTo(this.size/2, -this.size/4, this.size/2, this.size/4, 0, this.size/2);
        ctx.bezierCurveTo(-this.size/2, this.size/4, -this.size/2, -this.size/4, 0, -this.size/2);
        ctx.fill();
        
        ctx.shadowColor = 'transparent';
        
        // 草莓叶子
        ctx.fillStyle = '#228B22';
        for (let i = 0; i < 5; i++) {
            const angle = (i / 5) * Math.PI * 2 - Math.PI/2;
            const x = Math.cos(angle) * this.size/6;
            const y = Math.sin(angle) * this.size/6 - this.size/2;
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(angle);
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(-this.size/12, -this.size/6);
            ctx.lineTo(this.size/12, -this.size/6);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }
        
        // 叶子中心
        ctx.fillStyle = '#32CD32';
        ctx.beginPath();
        ctx.arc(0, -this.size/2, this.size/8, 0, Math.PI * 2);
        ctx.fill();
        
        // 草莓种子（更自然的分布）
        ctx.fillStyle = '#FFFF99';
        const seeds = [
            {x: -this.size/6, y: -this.size/6},
            {x: this.size/6, y: -this.size/6},
            {x: -this.size/4, y: 0},
            {x: this.size/4, y: 0},
            {x: 0, y: 0},
            {x: -this.size/6, y: this.size/6},
            {x: this.size/6, y: this.size/6},
            {x: 0, y: this.size/4}
        ];
        
        for (const seed of seeds) {
            ctx.beginPath();
            ctx.ellipse(seed.x, seed.y, this.size/20, this.size/25, Math.PI/4, 0, Math.PI * 2);
            ctx.fill();
        }
        
        // 高光
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.beginPath();
        ctx.ellipse(-this.size/4, -this.size/3, this.size/8, this.size/6, -Math.PI/4, 0, Math.PI * 2);
        ctx.fill();
    }
    
    renderFish(ctx) {
        // 添加阴影
        ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
        ctx.shadowBlur = 5;
        ctx.shadowOffsetX = 2;
        ctx.shadowOffsetY = 2;
        
        // 鱼身体 - 使用渐变
        const gradient = ctx.createLinearGradient(-this.size/2, -this.size/3, this.size/2, this.size/3);
        gradient.addColorStop(0, '#B0E0E6');
        gradient.addColorStop(0.5, this.color);
        gradient.addColorStop(1, '#4682B4');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.ellipse(0, 0, this.size/2, this.size/3, 0, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.shadowColor = 'transparent';
        
        // 鱼鳞纹理
        ctx.strokeStyle = 'rgba(70, 130, 180, 0.3)';
        ctx.lineWidth = 1;
        for (let i = -2; i <= 2; i++) {
            for (let j = -1; j <= 1; j++) {
                ctx.beginPath();
                ctx.arc(i * this.size/8, j * this.size/6, this.size/12, 0, Math.PI * 2);
                ctx.stroke();
            }
        }
        
        // 尾巴
        const tailGradient = ctx.createLinearGradient(this.size/2, 0, this.size, 0);
        tailGradient.addColorStop(0, this.color);
        tailGradient.addColorStop(1, '#4682B4');
        ctx.fillStyle = tailGradient;
        ctx.beginPath();
        ctx.moveTo(this.size/2, 0);
        ctx.lineTo(this.size, -this.size/3);
        ctx.lineTo(this.size * 0.9, 0);
        ctx.lineTo(this.size, this.size/3);
        ctx.closePath();
        ctx.fill();
        
        // 尾巴纹理
        ctx.strokeStyle = '#4682B4';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(this.size/2, 0);
        ctx.lineTo(this.size * 0.9, 0);
        ctx.stroke();
        
        // 背鳍
        ctx.fillStyle = '#4682B4';
        ctx.beginPath();
        ctx.moveTo(-this.size/6, -this.size/3);
        ctx.lineTo(0, -this.size/2);
        ctx.lineTo(this.size/6, -this.size/3);
        ctx.closePath();
        ctx.fill();
        
        // 眼睛白色部分
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(-this.size/4, -this.size/8, this.size/6, 0, Math.PI * 2);
        ctx.fill();
        
        // 眼睛黑色瞳孔
        ctx.fillStyle = '#000000';
        ctx.beginPath();
        ctx.arc(-this.size/4, -this.size/8, this.size/12, 0, Math.PI * 2);
        ctx.fill();
        
        // 眼睛高光
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(-this.size/4 + this.size/20, -this.size/8 - this.size/20, this.size/20, 0, Math.PI * 2);
        ctx.fill();
        
        // 嘴巴
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 1.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(-this.size/2, 0, this.size/8, -Math.PI/4, Math.PI/4);
        ctx.stroke();
    }
    
    renderChocolate(ctx) {
        // 添加阴影
        ctx.shadowColor = 'rgba(0, 0, 0, 0.4)';
        ctx.shadowBlur = 5;
        ctx.shadowOffsetX = 2;
        ctx.shadowOffsetY = 2;
        
        // 巧克力块 - 使用渐变
        const gradient = ctx.createLinearGradient(-this.size/2, -this.size/2, this.size/2, this.size/2);
        gradient.addColorStop(0, '#8B4513');
        gradient.addColorStop(0.5, this.color);
        gradient.addColorStop(1, '#3E2723');
        ctx.fillStyle = gradient;
        ctx.fillRect(-this.size/2, -this.size/2, this.size, this.size);
        
        ctx.shadowColor = 'transparent';
        
        // 巧克力边缘高光
        ctx.strokeStyle = '#A0522D';
        ctx.lineWidth = 2;
        ctx.strokeRect(-this.size/2 + 2, -this.size/2 + 2, this.size - 4, this.size - 4);
        
        // 分割线（4块）
        ctx.strokeStyle = '#654321';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, -this.size/2);
        ctx.lineTo(0, this.size/2);
        ctx.moveTo(-this.size/2, 0);
        ctx.lineTo(this.size/2, 0);
        ctx.stroke();
        
        // 每块巧克力的高光
        const highlights = [
            {x: -this.size/4, y: -this.size/4},
            {x: this.size/4, y: -this.size/4},
            {x: -this.size/4, y: this.size/4},
            {x: this.size/4, y: this.size/4}
        ];
        
        ctx.fillStyle = 'rgba(139, 69, 19, 0.3)';
        for (const h of highlights) {
            ctx.fillRect(h.x - this.size/8, h.y - this.size/8, this.size/6, this.size/6);
        }
        
        // 巧克力纹理
        ctx.fillStyle = 'rgba(160, 82, 45, 0.2)';
        for (const h of highlights) {
            ctx.beginPath();
            ctx.arc(h.x - this.size/12, h.y - this.size/12, this.size/16, 0, Math.PI * 2);
            ctx.fill();
        }
    }
}
