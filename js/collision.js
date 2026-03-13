// 碰撞检测系统

class CollisionSystem {
    // 检查套索与实体的碰撞
    checkLassoCollisions(lasso, entities) {
        if (lasso.state !== 'launching') {
            return null;
        }
        
        const tipX = lasso.tipX;
        const tipY = lasso.tipY;
        
        let closestEntity = null;
        let closestDistance = Infinity;
        
        for (const entity of entities) {
            let collision = false;
            let distance = 0;
            
            // 根据实体类型检查碰撞
            if (entity.shape === 'circle') {
                collision = this.checkPointCircleCollision(
                    tipX, tipY,
                    entity.x, entity.y, entity.size / 2
                );
                distance = Utils.distance(tipX, tipY, entity.x, entity.y);
            } else {
                // 矩形碰撞
                collision = this.checkPointRectCollision(
                    tipX, tipY,
                    {
                        x: entity.x - entity.size / 2,
                        y: entity.y - entity.size / 2,
                        width: entity.size,
                        height: entity.size
                    }
                );
                distance = Utils.distance(tipX, tipY, entity.x, entity.y);
            }
            
            if (collision && distance < closestDistance) {
                closestEntity = entity;
                closestDistance = distance;
            }
        }
        
        return closestEntity;
    }
    
    // 点-圆碰撞检测
    checkPointCircleCollision(px, py, cx, cy, radius) {
        return Utils.pointInCircle(px, py, cx, cy, radius);
    }
    
    // 点-矩形碰撞检测
    checkPointRectCollision(px, py, rect) {
        return Utils.pointInRect(px, py, rect);
    }
}
