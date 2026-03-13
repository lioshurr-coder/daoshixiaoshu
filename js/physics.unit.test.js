// PhysicsSystem 单元测试
// Feature: mouse-food-thief-game
// Task 4.3: 编写PhysicsSystem单元测试

import { describe, it, expect, beforeEach } from 'vitest';

// 模拟 CONFIG
global.CONFIG = {
    LASSO: {
        SWING_ANGLE_RANGE: 145,
        SWING_SPEED: 2,
        LAUNCH_SPEED: 8,
        RETRACT_SPEED_BASE: 5,
        EMPTY_RETRACT_TIME: 2000,
        MAX_LENGTH: 600
    }
};

// 模拟 Utils
global.Utils = {
    degToRad: (degrees) => degrees * Math.PI / 180,
    radToDeg: (radians) => radians * 180 / Math.PI
};

// PhysicsSystem 类
class PhysicsSystem {
    constructor() {
        this.gravity = 0.5;
    }
    
    updateLassoSwing(lasso, deltaTime) {
        const maxAngle = CONFIG.LASSO.SWING_ANGLE_RANGE / 2;
        const swingSpeed = CONFIG.LASSO.SWING_SPEED;
        
        lasso.angle += lasso.swingDirection * swingSpeed;
        
        if (lasso.angle >= maxAngle) {
            lasso.angle = maxAngle;
            lasso.swingDirection = -1;
        } else if (lasso.angle <= -maxAngle) {
            lasso.angle = -maxAngle;
            lasso.swingDirection = 1;
        }
    }
    
    updateLassoLaunch(lasso, deltaTime) {
        const speed = CONFIG.LASSO.LAUNCH_SPEED;
        const angleRad = Utils.degToRad(lasso.launchAngle);
        
        lasso.length += speed;
        
        lasso.tipX = lasso.origin.x + Math.sin(angleRad) * lasso.length;
        lasso.tipY = lasso.origin.y + Math.cos(angleRad) * lasso.length;
        
        if (lasso.length >= CONFIG.LASSO.MAX_LENGTH) {
            lasso.length = CONFIG.LASSO.MAX_LENGTH;
            return true;
        }
        
        return false;
    }
    
    updateLassoRetract(lasso, deltaTime, weight = 1) {
        const baseSpeed = CONFIG.LASSO.RETRACT_SPEED_BASE;
        const speed = baseSpeed / weight;
        
        lasso.length -= speed;
        
        const angleRad = Utils.degToRad(lasso.launchAngle);
        lasso.tipX = lasso.origin.x + Math.sin(angleRad) * lasso.length;
        lasso.tipY = lasso.origin.y + Math.cos(angleRad) * lasso.length;
        
        if (lasso.length <= 0) {
            lasso.length = 0;
            return true;
        }
        
        return false;
    }
    
    checkGroundCollision(lasso, groundY) {
        return lasso.tipY >= groundY;
    }
}

describe('PhysicsSystem 单元测试', () => {
    let physicsSystem;

    beforeEach(() => {
        physicsSystem = new PhysicsSystem();
    });

    describe('套索摆动角度边界测试', () => {
        it('应该限制套索摆动在-72.5度到72.5度范围内', () => {
            const maxAngle = CONFIG.LASSO.SWING_ANGLE_RANGE / 2; // 72.5度
            
            // 测试正向摆动到达边界
            const lasso1 = {
                angle: 70,
                swingDirection: 1,
                state: 'swinging'
            };
            
            // 更新多次直到到达边界
            for (let i = 0; i < 10; i++) {
                physicsSystem.updateLassoSwing(lasso1, 1/60);
            }
            
            // 验证角度不超过最大值
            expect(lasso1.angle).toBeLessThanOrEqual(maxAngle);
            expect(lasso1.angle).toBeGreaterThanOrEqual(-maxAngle);
            
            // 测试负向摆动到达边界
            const lasso2 = {
                angle: -70,
                swingDirection: -1,
                state: 'swinging'
            };
            
            // 更新多次直到到达边界
            for (let i = 0; i < 10; i++) {
                physicsSystem.updateLassoSwing(lasso2, 1/60);
            }
            
            // 验证角度不超过最小值
            expect(lasso2.angle).toBeLessThanOrEqual(maxAngle);
            expect(lasso2.angle).toBeGreaterThanOrEqual(-maxAngle);
        });

        it('应该在到达正边界72.5度时反转方向', () => {
            const maxAngle = CONFIG.LASSO.SWING_ANGLE_RANGE / 2; // 72.5度
            
            const lasso = {
                angle: maxAngle - 1, // 接近边界
                swingDirection: 1,
                state: 'swinging'
            };
            
            // 更新直到到达边界
            physicsSystem.updateLassoSwing(lasso, 1/60);
            
            // 验证到达边界
            expect(lasso.angle).toBe(maxAngle);
            // 验证方向反转
            expect(lasso.swingDirection).toBe(-1);
        });

        it('应该在到达负边界-72.5度时反转方向', () => {
            const maxAngle = CONFIG.LASSO.SWING_ANGLE_RANGE / 2; // 72.5度
            
            const lasso = {
                angle: -maxAngle + 1, // 接近边界
                swingDirection: -1,
                state: 'swinging'
            };
            
            // 更新直到到达边界
            physicsSystem.updateLassoSwing(lasso, 1/60);
            
            // 验证到达边界
            expect(lasso.angle).toBe(-maxAngle);
            // 验证方向反转
            expect(lasso.swingDirection).toBe(1);
        });

        it('应该在边界值正好为72.5度时保持在边界', () => {
            const maxAngle = CONFIG.LASSO.SWING_ANGLE_RANGE / 2; // 72.5度
            
            const lasso = {
                angle: maxAngle,
                swingDirection: 1,
                state: 'swinging'
            };
            
            physicsSystem.updateLassoSwing(lasso, 1/60);
            
            // 验证角度保持在边界
            expect(lasso.angle).toBe(maxAngle);
            // 验证方向反转
            expect(lasso.swingDirection).toBe(-1);
        });

        it('应该在边界值正好为-72.5度时保持在边界', () => {
            const maxAngle = CONFIG.LASSO.SWING_ANGLE_RANGE / 2; // 72.5度
            
            const lasso = {
                angle: -maxAngle,
                swingDirection: -1,
                state: 'swinging'
            };
            
            physicsSystem.updateLassoSwing(lasso, 1/60);
            
            // 验证角度保持在边界
            expect(lasso.angle).toBe(-maxAngle);
            // 验证方向反转
            expect(lasso.swingDirection).toBe(1);
        });
    });

    describe('空套索收回时间测试', () => {
        it('空套索应该在2秒内收回（需求4.2）', () => {
            // 空套索收回时间配置为2000毫秒（2秒）
            const emptyRetractTime = CONFIG.LASSO.EMPTY_RETRACT_TIME; // 2000ms
            expect(emptyRetractTime).toBe(2000);
            
            // 计算收回速度：需要在2秒内收回最大长度
            // 假设60 FPS，2秒 = 120帧
            const framesIn2Seconds = 120;
            const maxLength = CONFIG.LASSO.MAX_LENGTH; // 600
            const baseSpeed = CONFIG.LASSO.RETRACT_SPEED_BASE; // 5
            
            // 创建一个空套索（weight = 1）
            const lasso = {
                origin: { x: 600, y: 100 },
                launchAngle: 0,
                length: maxLength,
                tipX: 600,
                tipY: 700,
                state: 'retracting'
            };
            
            let frameCount = 0;
            let completed = false;
            
            // 模拟收回过程
            while (frameCount < framesIn2Seconds && !completed) {
                completed = physicsSystem.updateLassoRetract(lasso, 1/60, 1);
                frameCount++;
            }
            
            // 验证在2秒内完成收回
            expect(completed).toBe(true);
            expect(frameCount).toBeLessThanOrEqual(framesIn2Seconds);
            expect(lasso.length).toBe(0);
        });

        it('空套索收回速度应该为基础速度（weight=1）', () => {
            const baseSpeed = CONFIG.LASSO.RETRACT_SPEED_BASE; // 5
            
            const lasso = {
                origin: { x: 600, y: 100 },
                launchAngle: 0,
                length: 100,
                tipX: 600,
                tipY: 200,
                state: 'retracting'
            };
            
            const initialLength = lasso.length;
            
            // 执行一次收回更新
            physicsSystem.updateLassoRetract(lasso, 1/60, 1);
            
            // 验证长度减少量等于基础速度
            const lengthChange = initialLength - lasso.length;
            expect(lengthChange).toBeCloseTo(baseSpeed, 5);
        });

        it('空套索从最大长度收回到0应该正好120帧（2秒@60fps）', () => {
            const maxLength = CONFIG.LASSO.MAX_LENGTH; // 600
            const baseSpeed = CONFIG.LASSO.RETRACT_SPEED_BASE; // 5
            
            // 计算理论帧数：600 / 5 = 120帧
            const expectedFrames = maxLength / baseSpeed;
            expect(expectedFrames).toBe(120);
            
            const lasso = {
                origin: { x: 600, y: 100 },
                launchAngle: 0,
                length: maxLength,
                tipX: 600,
                tipY: 700,
                state: 'retracting'
            };
            
            let frameCount = 0;
            let completed = false;
            
            // 模拟收回过程
            while (!completed && frameCount < 200) {
                completed = physicsSystem.updateLassoRetract(lasso, 1/60, 1);
                frameCount++;
            }
            
            // 验证帧数
            expect(frameCount).toBe(expectedFrames);
            expect(lasso.length).toBe(0);
        });
    });

    describe('套索发射速度常量测试', () => {
        it('套索发射速度应该为常量8（需求3.1）', () => {
            const launchSpeed = CONFIG.LASSO.LAUNCH_SPEED;
            expect(launchSpeed).toBe(8);
        });

        it('套索每帧发射长度应该恒定为8', () => {
            const lasso = {
                origin: { x: 600, y: 100 },
                launchAngle: 0,
                length: 0,
                tipX: 600,
                tipY: 100,
                state: 'launching'
            };
            
            const lengthChanges = [];
            
            // 执行10次发射更新
            for (let i = 0; i < 10; i++) {
                const beforeLength = lasso.length;
                const reachedMax = physicsSystem.updateLassoLaunch(lasso, 1/60);
                
                if (reachedMax) break;
                
                const lengthChange = lasso.length - beforeLength;
                lengthChanges.push(lengthChange);
            }
            
            // 验证所有长度变化都相等
            expect(lengthChanges.length).toBeGreaterThan(0);
            
            for (const change of lengthChanges) {
                expect(change).toBe(CONFIG.LASSO.LAUNCH_SPEED);
            }
        });

        it('套索发射速度不应该受角度影响', () => {
            const testAngles = [-72.5, -45, 0, 45, 72.5];
            
            for (const angle of testAngles) {
                const lasso = {
                    origin: { x: 600, y: 100 },
                    launchAngle: angle,
                    length: 0,
                    tipX: 600,
                    tipY: 100,
                    state: 'launching'
                };
                
                const beforeLength = lasso.length;
                physicsSystem.updateLassoLaunch(lasso, 1/60);
                const lengthChange = lasso.length - beforeLength;
                
                // 验证长度变化恒定
                expect(lengthChange).toBe(CONFIG.LASSO.LAUNCH_SPEED);
            }
        });

        it('套索发射速度应该在整个发射过程中保持恒定', () => {
            const lasso = {
                origin: { x: 600, y: 100 },
                launchAngle: 30,
                length: 0,
                tipX: 600,
                tipY: 100,
                state: 'launching'
            };
            
            const speeds = [];
            
            // 执行多次发射更新
            for (let i = 0; i < 50; i++) {
                const beforeLength = lasso.length;
                const reachedMax = physicsSystem.updateLassoLaunch(lasso, 1/60);
                
                if (reachedMax) break;
                
                const speed = lasso.length - beforeLength;
                speeds.push(speed);
            }
            
            // 验证所有速度都相等
            expect(speeds.length).toBeGreaterThan(0);
            
            const firstSpeed = speeds[0];
            for (const speed of speeds) {
                expect(speed).toBe(firstSpeed);
                expect(speed).toBe(CONFIG.LASSO.LAUNCH_SPEED);
            }
        });

        it('套索达到最大长度时应该停止发射', () => {
            const lasso = {
                origin: { x: 600, y: 100 },
                launchAngle: 0,
                length: CONFIG.LASSO.MAX_LENGTH - CONFIG.LASSO.LAUNCH_SPEED,
                tipX: 600,
                tipY: 100,
                state: 'launching'
            };
            
            // 执行一次更新应该达到最大长度
            const reachedMax = physicsSystem.updateLassoLaunch(lasso, 1/60);
            
            expect(reachedMax).toBe(true);
            expect(lasso.length).toBe(CONFIG.LASSO.MAX_LENGTH);
            
            // 再次更新不应该继续增加长度
            const beforeLength = lasso.length;
            physicsSystem.updateLassoLaunch(lasso, 1/60);
            expect(lasso.length).toBe(beforeLength);
        });
    });
});
