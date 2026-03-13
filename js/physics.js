// 物理系统

class PhysicsSystem {
    constructor() {
        this.gravity = 0.5;
    }
    
    // 更新套索摆动
    updateLassoSwing(lasso, deltaTime) {
        const maxAngle = CONFIG.LASSO.SWING_ANGLE_RANGE / 2;
        const swingSpeed = CONFIG.LASSO.SWING_SPEED;
        
        // 更新角度
        lasso.angle += lasso.swingDirection * swingSpeed;
        
        // 检查边界并反转方向
        if (lasso.angle >= maxAngle) {
            lasso.angle = maxAngle;
            lasso.swingDirection = -1;
        } else if (lasso.angle <= -maxAngle) {
            lasso.angle = -maxAngle;
            lasso.swingDirection = 1;
        }
    }
    
    // 更新套索发射
    updateLassoLaunch(lasso, deltaTime) {
        const speed = CONFIG.LASSO.LAUNCH_SPEED;
        const angleRad = Utils.degToRad(lasso.launchAngle);
        
        // 计算速度分量
        const vx = Math.sin(angleRad) * speed;
        const vy = Math.cos(angleRad) * speed;
        
        // 更新套索长度
        lasso.length += speed;
        
        // 更新套索尖端位置
        lasso.tipX = lasso.origin.x + Math.sin(angleRad) * lasso.length;
        lasso.tipY = lasso.origin.y + Math.cos(angleRad) * lasso.length;
        
        // 检查是否达到最大长度 - 达到600时返回true表示需要收回
        if (lasso.length >= CONFIG.LASSO.MAX_LENGTH) {
            lasso.length = CONFIG.LASSO.MAX_LENGTH;
            console.log(`Lasso reached max length: ${lasso.length} >= ${CONFIG.LASSO.MAX_LENGTH}`);
            return true; // 达到最大长度，需要收回
        }
        
        return false; // 继续发射
    }
    
    // 检查套索是否与家具碰撞
    checkFurnitureCollision(lasso, furniture) {
        // 套索可以穿过家具，返回false表示不碰撞
        return false;
    }
    
    // 检查套索是否与任何家具碰撞
    checkLassoFurnitureCollision(lasso) {
        // 套索可以穿过所有家具，返回null表示没有碰撞
        return null;
    }
    
    // 更新套索收回
    updateLassoRetract(lasso, deltaTime, weight = 1) {
        const baseSpeed = CONFIG.LASSO.RETRACT_SPEED_BASE;
        const speed = baseSpeed / weight;
        
        // 减少套索长度
        lasso.length -= speed;
        
        // 更新套索尖端位置
        const angleRad = Utils.degToRad(lasso.launchAngle);
        lasso.tipX = lasso.origin.x + Math.sin(angleRad) * lasso.length;
        lasso.tipY = lasso.origin.y + Math.cos(angleRad) * lasso.length;
        
        // 如果收回完成
        if (lasso.length <= 0) {
            lasso.length = 0;
            return true; // 收回完成
        }
        
        return false; // 收回中
    }
    
    // 检查地面碰撞
    checkGroundCollision(lasso, groundY) {
        return lasso.tipY >= groundY;
    }
}
