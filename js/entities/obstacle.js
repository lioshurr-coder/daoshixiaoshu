// 障碍物类

class Obstacle {
    constructor(type, x, y) {
        this.type = type;
        this.x = x;
        this.y = y;
        this.config = OBSTACLE_CONFIGS[type];
        this.velocity = { x: 0, y: 0 };
        this.retractTime = this.config.retractTime;
        this.caloriesPenalty = this.config.caloriesPenalty;
        this.color = this.config.color;
        this.size = this.config.size;
        this.shape = 'circle';
        this.entityType = 'obstacle';
        this.movementRange = { min: 0, max: 0 };
        this.initialPos = { x, y };
    }
    
    update(deltaTime) {
        // 更新位置
        this.x += this.velocity.x;
        this.y += this.velocity.y;
        
        // 边界检查和反弹
        if (this.type === 'cockroach') {
            // 横向移动
            if (this.x <= this.movementRange.min || this.x >= this.movementRange.max) {
                this.velocity.x *= -1;
                this.direction = this.velocity.x > 0 ? 1 : -1;  // 同步更新方向
                this.x = Utils.clamp(this.x, this.movementRange.min, this.movementRange.max);
            }
        } else if (this.type === 'spider') {
            // 垂直移动
            if (this.y <= this.movementRange.min || this.y >= this.movementRange.max) {
                this.velocity.y *= -1;
                this.direction = this.velocity.y > 0 ? 1 : -1;  // 同步更新方向
                this.y = Utils.clamp(this.y, this.movementRange.min, this.movementRange.max);
            }
        }
    }
    
    render(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        
        if (this.type === 'cockroach') {
            this.renderCockroach(ctx);
        } else if (this.type === 'spider') {
            this.renderSpider(ctx);
        } else if (this.type === 'ant') {
            this.renderAnt(ctx);
        }
        
        ctx.restore();
    }
    
    renderCockroach(ctx) {
        // 蟑螂身体
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, this.size/2, this.size/3, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // 触角
        ctx.strokeStyle = this.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-this.size/3, -this.size/3);
        ctx.lineTo(-this.size/2, -this.size/2);
        ctx.moveTo(this.size/3, -this.size/3);
        ctx.lineTo(this.size/2, -this.size/2);
        ctx.stroke();
        
        // 腿
        for (let i = -1; i <= 1; i++) {
            ctx.beginPath();
            ctx.moveTo(i * this.size/4, 0);
            ctx.lineTo(i * this.size/4, this.size/2);
            ctx.stroke();
        }
    }
    
    renderSpider(ctx) {
        // 蜘蛛身体
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(0, 0, this.size/2, 0, Math.PI * 2);
        ctx.fill();
        
        // 8条腿
        ctx.strokeStyle = this.color;
        ctx.lineWidth = 2;
        for (let i = 0; i < 8; i++) {
            const angle = (i / 8) * Math.PI * 2;
            const x1 = Math.cos(angle) * this.size/2;
            const y1 = Math.sin(angle) * this.size/2;
            const x2 = Math.cos(angle) * this.size;
            const y2 = Math.sin(angle) * this.size;
            
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
        }
        
        // 眼睛
        ctx.fillStyle = '#FF0000';
        ctx.beginPath();
        ctx.arc(-this.size/4, -this.size/4, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(this.size/4, -this.size/4, 2, 0, Math.PI * 2);
        ctx.fill();
    }
    
    renderAnt(ctx) {
        // 蚂蚁身体（三个圆）
        ctx.fillStyle = this.color;
        
        // 头
        ctx.beginPath();
        ctx.arc(-this.size/2, 0, this.size/4, 0, Math.PI * 2);
        ctx.fill();
        
        // 胸
        ctx.beginPath();
        ctx.arc(0, 0, this.size/3, 0, Math.PI * 2);
        ctx.fill();
        
        // 腹
        ctx.beginPath();
        ctx.arc(this.size/2, 0, this.size/4, 0, Math.PI * 2);
        ctx.fill();
        
        // 触角
        ctx.strokeStyle = this.color;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-this.size/2, 0);
        ctx.lineTo(-this.size, -this.size/2);
        ctx.moveTo(-this.size/2, 0);
        ctx.lineTo(-this.size, this.size/2);
        ctx.stroke();
        
        // 腿
        for (let i = -1; i <= 1; i++) {
            ctx.beginPath();
            ctx.moveTo(i * this.size/3, 0);
            ctx.lineTo(i * this.size/3, this.size/2);
            ctx.stroke();
        }
    }
}

// 蟑螂类
class Cockroach extends Obstacle {
    constructor(x, y) {
        super('cockroach', x, y);
        const speed = CONFIG.LASSO.LAUNCH_SPEED * this.config.speedMultiplier;
        this.direction = Math.random() > 0.5 ? 1 : -1;  // 记录方向
        this.velocity.x = speed * this.direction;
        this.movementRange = { min: 50, max: CONFIG.CANVAS.WIDTH - 50 };
    }
}

// 蜘蛛类
class Spider extends Obstacle {
    constructor(x, y) {
        super('spider', x, y);
        const speed = CONFIG.LASSO.LAUNCH_SPEED * this.config.speedMultiplier;
        this.direction = Math.random() > 0.5 ? 1 : -1;  // 记录方向
        this.velocity.y = speed * this.direction;
        this.movementRange = { min: CONFIG.SCENE.BEAM_Y + 100, max: CONFIG.SCENE.GROUND_Y - 100 };
    }
}

// 蚂蚁类
class Ant extends Obstacle {
    constructor(x, y) {
        super('ant', x, y);
        // 蚂蚁不移动
        this.velocity.x = 0;
        this.velocity.y = 0;
    }
}
