// 工具函数

class Utils {
    // 角度转弧度
    static degToRad(degrees) {
        return degrees * Math.PI / 180;
    }
    
    // 弧度转角度
    static radToDeg(radians) {
        return radians * 180 / Math.PI;
    }
    
    // 随机整数
    static randomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
    
    // 随机浮点数
    static randomFloat(min, max) {
        return Math.random() * (max - min) + min;
    }
    
    // 从数组中随机选择
    static randomChoice(array) {
        return array[Math.floor(Math.random() * array.length)];
    }
    
    // 限制值在范围内
    static clamp(value, min, max) {
        return Math.max(min, Math.min(max, value));
    }
    
    // 计算两点距离
    static distance(x1, y1, x2, y2) {
        const dx = x2 - x1;
        const dy = y2 - y1;
        return Math.sqrt(dx * dx + dy * dy);
    }
    
    // 检查矩形是否重叠
    static rectOverlap(rect1, rect2) {
        return !(rect1.x + rect1.width < rect2.x ||
                rect2.x + rect2.width < rect1.x ||
                rect1.y + rect1.height < rect2.y ||
                rect2.y + rect2.height < rect1.y);
    }
    
    // 检查点是否在矩形内
    static pointInRect(px, py, rect) {
        return px >= rect.x && px <= rect.x + rect.width &&
               py >= rect.y && py <= rect.y + rect.height;
    }
    
    // 检查点是否在圆内
    static pointInCircle(px, py, cx, cy, radius) {
        return this.distance(px, py, cx, cy) <= radius;
    }
}
