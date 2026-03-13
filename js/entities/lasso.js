// 套索类

class Lasso {
    constructor(originX, originY) {
        this.origin = { x: originX, y: originY };
        this.angle = 0; // 当前摆动角度
        this.swingDirection = 1; // 摆动方向：1或-1
        this.length = 0;
        this.state = 'swinging'; // swinging, launching, retracting
        this.launchAngle = 0; // 发射时的角度
        this.capturedEntity = null;
        this.tipX = originX;
        this.tipY = originY;
        this.retractStartTime = 0;
        this.retractDuration = 0;
        this.retractStartLength = 0; // 开始收回时的长度
        this.launchStartTime = 0; // 记录发射开始时间
        this.maxLaunchDuration = 3000; // 最大发射时间3秒，超过强制收回
    }
    
    // 发射套索
    launch() {
        if (this.state !== 'swinging') return false;
        
        this.state = 'launching';
        this.launchAngle = this.angle;
        this.length = 0;
        this.launchStartTime = Date.now(); // 记录发射时间
        return true;
    }
    
    // 开始收回套索
    retract(entity = null, duration = CONFIG.LASSO.EMPTY_RETRACT_TIME) {
        // 强制收回：无论当前状态如何，都可以收回
        this.state = 'retracting';
        this.capturedEntity = entity;
        this.retractStartTime = Date.now();
        this.retractDuration = duration;
        this.retractStartLength = this.length; // 记录开始收回时的长度
    }
    
    // 剪断套索
    cut() {
        if (this.state === 'swinging') return false;
        
        this.state = 'swinging';
        this.length = 0;
        this.capturedEntity = null;
        this.angle = 0;
        return true;
    }
    
    // 获取套索尖端位置
    getTipPosition() {
        return { x: this.tipX, y: this.tipY };
    }
    
    // 强制紧急收回（无论任何状态）
    forceRetract() {
        if (this.state === 'swinging') return; // 已经在摆动状态，无需收回
        
        // 强制立即收回，使用最短时间
        this.state = 'retracting';
        this.retractStartTime = Date.now();
        this.retractDuration = 100; // 100ms 快速收回
        this.retractStartLength = this.length; // 记录当前长度
        this.capturedEntity = null; // 丢弃任何捕获的实体
    }
    
    // 更新套索
    update(deltaTime, physicsSystem) {
        // 安全检查：如果状态异常，强制收回
        if (!this.state || (this.state !== 'swinging' && this.state !== 'launching' && this.state !== 'retracting')) {
            console.warn('Lasso in invalid state, forcing retract');
            this.forceRetract();
        }
        
        if (this.state === 'swinging') {
            physicsSystem.updateLassoSwing(this, deltaTime);
            
            // 更新尖端位置（摆动时在原点）
            const angleRad = Utils.degToRad(this.angle);
            this.tipX = this.origin.x + Math.sin(angleRad) * 30;
            this.tipY = this.origin.y + 30;
            
        } else if (this.state === 'launching') {
            // 检查是否超时，超时强制收回
            const launchDuration = Date.now() - this.launchStartTime;
            if (launchDuration > this.maxLaunchDuration) {
                console.log('Lasso timeout, forcing retract');
                this.retract(null, CONFIG.LASSO.EMPTY_RETRACT_TIME);
                return null;
            }
            
            // 安全检查：如果长度异常或达到600，强制收回
            if (this.length < 0 || this.length >= CONFIG.LASSO.MAX_LENGTH) {
                if (this.length >= CONFIG.LASSO.MAX_LENGTH) {
                    console.log(`Lasso length check: ${this.length} >= ${CONFIG.LASSO.MAX_LENGTH}, forcing retract`);
                } else {
                    console.warn('Lasso length abnormal (negative), forcing retract');
                }
                this.retract(null, CONFIG.LASSO.EMPTY_RETRACT_TIME);
                return null;
            }
            
            // 更新发射状态
            const reachedMaxLength = physicsSystem.updateLassoLaunch(this, deltaTime);
            
            // 如果达到最大长度（600），自动开始收回
            if (reachedMaxLength) {
                console.log('Physics system reported max length reached, auto retracting');
                this.retract(null, CONFIG.LASSO.EMPTY_RETRACT_TIME);
            }
            
        } else if (this.state === 'retracting') {
            const elapsed = Date.now() - this.retractStartTime;
            const progress = Math.min(elapsed / this.retractDuration, 1);
            
            // 安全检查：如果收回时间过长（超过10秒），强制完成
            if (elapsed > 10000) {
                console.warn('Retract taking too long, forcing completion');
                this.state = 'swinging';
                this.length = 0;
                this.angle = 0;
                const captured = this.capturedEntity;
                this.capturedEntity = null;
                return captured;
            }
            
            // 根据进度计算长度 - 从开始收回时的长度线性减少到0
            this.length = this.retractStartLength * (1 - progress);
            
            // 安全检查：确保长度不为负
            if (this.length < 0) this.length = 0;
            
            // 更新尖端位置
            const angleRad = Utils.degToRad(this.launchAngle);
            this.tipX = this.origin.x + Math.sin(angleRad) * this.length;
            this.tipY = this.origin.y + Math.cos(angleRad) * this.length;
            
            // 如果收回完成
            if (progress >= 1) {
                this.state = 'swinging';
                this.length = 0;
                this.angle = 0;
                const captured = this.capturedEntity;
                this.capturedEntity = null;
                return captured; // 返回捕获的实体
            }
        }
        
        return null;
    }
    
    // 渲染套索
    render(ctx) {
        ctx.save();
        
        if (this.state === 'swinging') {
            // 渲染摆动的套索
            const angleRad = Utils.degToRad(this.angle);
            const endX = this.origin.x + Math.sin(angleRad) * 30;
            const endY = this.origin.y + 30;
            
            ctx.strokeStyle = '#8B4513';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(this.origin.x, this.origin.y);
            ctx.lineTo(endX, endY);
            ctx.stroke();
            
            // 绘制套索环
            ctx.fillStyle = '#D2691E';
            ctx.beginPath();
            ctx.arc(endX, endY, 5, 0, Math.PI * 2);
            ctx.fill();
            
        } else {
            // 渲染发射或收回的套索
            ctx.strokeStyle = '#8B4513';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(this.origin.x, this.origin.y);
            ctx.lineTo(this.tipX, this.tipY);
            ctx.stroke();
            
            // 绘制套索尖端
            ctx.fillStyle = '#FFD700';
            ctx.beginPath();
            ctx.arc(this.tipX, this.tipY, 6, 0, Math.PI * 2);
            ctx.fill();
            
            // 如果捕获了实体，绘制实体
            if (this.capturedEntity) {
                this.capturedEntity.x = this.tipX;
                this.capturedEntity.y = this.tipY;
            }
        }
        
        ctx.restore();
    }
}
