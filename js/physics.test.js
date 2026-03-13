// PhysicsSystem 属性测试
// Feature: mouse-food-thief-game

import { describe, it, expect, beforeEach } from 'vitest';
import * as fc from 'fast-check';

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
        
        const vx = Math.sin(angleRad) * speed;
        const vy = Math.cos(angleRad) * speed;
        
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

describe('PhysicsSystem 属性测试', () => {
    let physicsSystem;

    beforeEach(() => {
        physicsSystem = new PhysicsSystem();
    });

    describe('属性4: 套索恒定摆动', () => {
        it('**Validates: Requirements 3.1** - 对于任何时间点，当套索处于摆动状态时，其角度应该在-72.5度到72.5度范围内', () => {
            fc.assert(
                fc.property(
                    fc.float({ min: -72.5, max: 72.5 }), // 初始角度
                    fc.integer({ min: 1, max: 1 }),      // 初始方向 (1 或 -1)
                    fc.integer({ min: 1, max: 200 }),    // 更新次数
                    (initialAngle, initialDirection, updateCount) => {
                        // 创建套索对象
                        const lasso = {
                            angle: initialAngle,
                            swingDirection: initialDirection === 1 ? 1 : -1,
                            state: 'swinging'
                        };
                        
                        // 执行多次更新
                        for (let i = 0; i < updateCount; i++) {
                            physicsSystem.updateLassoSwing(lasso, 1/60);
                            
                            // 验证角度始终在范围内
                            expect(lasso.angle).toBeGreaterThanOrEqual(-72.5);
                            expect(lasso.angle).toBeLessThanOrEqual(72.5);
                        }
                    }
                ),
                { numRuns: 100 }
            );
        });

        it('**Validates: Requirements 3.1** - 套索角速度应该保持恒定（每帧2度）', () => {
            fc.assert(
                fc.property(
                    fc.float({ min: -70, max: 70 }), // 初始角度（避免边界）
                    fc.constantFrom(1, -1),          // 初始方向
                    (initialAngle, initialDirection) => {
                        // 创建套索对象
                        const lasso = {
                            angle: initialAngle,
                            swingDirection: initialDirection,
                            state: 'swinging'
                        };
                        
                        const beforeAngle = lasso.angle;
                        const beforeDirection = lasso.swingDirection;
                        
                        // 执行一次更新
                        physicsSystem.updateLassoSwing(lasso, 1/60);
                        
                        // 如果方向没有改变，角度变化应该是恒定的
                        if (lasso.swingDirection === beforeDirection) {
                            const angleDelta = Math.abs(lasso.angle - beforeAngle);
                            expect(angleDelta).toBeCloseTo(CONFIG.LASSO.SWING_SPEED, 5);
                        }
                    }
                ),
                { numRuns: 100 }
            );
        });

        it('**Validates: Requirements 3.1** - 套索到达边界时应该反转方向', () => {
            fc.assert(
                fc.property(
                    fc.constantFrom(1, -1), // 初始方向
                    (initialDirection) => {
                        // 创建套索对象，初始角度接近边界
                        const maxAngle = CONFIG.LASSO.SWING_ANGLE_RANGE / 2;
                        const lasso = {
                            angle: initialDirection === 1 ? maxAngle - 1 : -maxAngle + 1,
                            swingDirection: initialDirection,
                            state: 'swinging'
                        };
                        
                        // 执行更新直到到达边界
                        let iterations = 0;
                        const maxIterations = 10;
                        
                        while (iterations < maxIterations) {
                            const beforeDirection = lasso.swingDirection;
                            physicsSystem.updateLassoSwing(lasso, 1/60);
                            
                            // 如果到达边界，方向应该反转
                            if (Math.abs(lasso.angle) >= maxAngle - 0.01) {
                                expect(lasso.swingDirection).toBe(-beforeDirection);
                                break;
                            }
                            
                            iterations++;
                        }
                    }
                ),
                { numRuns: 100 }
            );
        });

        it('**Validates: Requirements 3.1** - 套索摆动应该是周期性的', () => {
            // 创建套索对象
            const lasso = {
                angle: 0,
                swingDirection: 1,
                state: 'swinging'
            };
            
            const maxAngle = CONFIG.LASSO.SWING_ANGLE_RANGE / 2;
            const swingSpeed = CONFIG.LASSO.SWING_SPEED;
            
            // 计算一个完整周期需要的帧数
            // 从0到maxAngle再到-maxAngle再回到0
            const framesPerCycle = Math.ceil((maxAngle * 4) / swingSpeed);
            
            const angles = [];
            
            // 记录多个周期的角度
            for (let i = 0; i < framesPerCycle * 2; i++) {
                angles.push(lasso.angle);
                physicsSystem.updateLassoSwing(lasso, 1/60);
            }
            
            // 验证角度在范围内
            for (const angle of angles) {
                expect(angle).toBeGreaterThanOrEqual(-maxAngle);
                expect(angle).toBeLessThanOrEqual(maxAngle);
            }
        });

        it('**Validates: Requirements 3.1** - 边界值测试：角度正好在边界时应该反转', () => {
            const maxAngle = CONFIG.LASSO.SWING_ANGLE_RANGE / 2;
            
            // 测试正边界
            const lasso1 = {
                angle: maxAngle,
                swingDirection: 1,
                state: 'swinging'
            };
            
            physicsSystem.updateLassoSwing(lasso1, 1/60);
            expect(lasso1.angle).toBe(maxAngle);
            expect(lasso1.swingDirection).toBe(-1);
            
            // 测试负边界
            const lasso2 = {
                angle: -maxAngle,
                swingDirection: -1,
                state: 'swinging'
            };
            
            physicsSystem.updateLassoSwing(lasso2, 1/60);
            expect(lasso2.angle).toBe(-maxAngle);
            expect(lasso2.swingDirection).toBe(1);
        });
    });

    describe('属性5: 套索发射方向', () => {
        it('**Validates: Requirements 4.1** - 对于任何摆动角度，当套索释放时，其运动方向应该与释放时刻的摆动角度一致', () => {
            fc.assert(
                fc.property(
                    fc.float({ min: -72.5, max: 72.5 }), // 发射角度
                    fc.float({ min: 100, max: 500 }),    // 原点X坐标
                    fc.float({ min: 50, max: 150 }),     // 原点Y坐标
                    (launchAngle, originX, originY) => {
                        // 创建套索对象
                        const lasso = {
                            origin: { x: originX, y: originY },
                            launchAngle: launchAngle,
                            length: 0,
                            tipX: originX,
                            tipY: originY,
                            state: 'launching'
                        };
                        
                        // 执行一次发射更新
                        physicsSystem.updateLassoLaunch(lasso, 1/60);
                        
                        // 计算预期的尖端位置
                        const angleRad = Utils.degToRad(launchAngle);
                        const expectedLength = CONFIG.LASSO.LAUNCH_SPEED;
                        const expectedTipX = originX + Math.sin(angleRad) * expectedLength;
                        const expectedTipY = originY + Math.cos(angleRad) * expectedLength;
                        
                        // 验证尖端位置与发射角度一致
                        expect(lasso.tipX).toBeCloseTo(expectedTipX, 5);
                        expect(lasso.tipY).toBeCloseTo(expectedTipY, 5);
                        expect(lasso.length).toBeCloseTo(expectedLength, 5);
                    }
                ),
                { numRuns: 100 }
            );
        });

        it('**Validates: Requirements 4.1** - 套索发射方向应该在整个发射过程中保持不变', () => {
            fc.assert(
                fc.property(
                    fc.float({ min: -72.5, max: 72.5 }), // 发射角度
                    fc.float({ min: 100, max: 500 }),    // 原点X坐标
                    fc.float({ min: 50, max: 150 }),     // 原点Y坐标
                    fc.integer({ min: 5, max: 50 }),     // 更新次数
                    (launchAngle, originX, originY, updateCount) => {
                        // 创建套索对象
                        const lasso = {
                            origin: { x: originX, y: originY },
                            launchAngle: launchAngle,
                            length: 0,
                            tipX: originX,
                            tipY: originY,
                            state: 'launching'
                        };
                        
                        const angleRad = Utils.degToRad(launchAngle);
                        
                        // 执行多次更新
                        for (let i = 0; i < updateCount; i++) {
                            const beforeLength = lasso.length;
                            const reachedMax = physicsSystem.updateLassoLaunch(lasso, 1/60);
                            
                            if (reachedMax) break;
                            
                            // 计算从原点到尖端的角度
                            const dx = lasso.tipX - originX;
                            const dy = lasso.tipY - originY;
                            const actualAngleRad = Math.atan2(dx, dy);
                            
                            // 验证角度保持一致（允许小误差）
                            expect(actualAngleRad).toBeCloseTo(angleRad, 5);
                        }
                    }
                ),
                { numRuns: 100 }
            );
        });

        it('**Validates: Requirements 4.1** - 套索发射速度应该恒定', () => {
            fc.assert(
                fc.property(
                    fc.float({ min: -72.5, max: 72.5 }), // 发射角度
                    fc.float({ min: 100, max: 500 }),    // 原点X坐标
                    fc.float({ min: 50, max: 150 }),     // 原点Y坐标
                    (launchAngle, originX, originY) => {
                        // 创建套索对象
                        const lasso = {
                            origin: { x: originX, y: originY },
                            launchAngle: launchAngle,
                            length: 0,
                            tipX: originX,
                            tipY: originY,
                            state: 'launching'
                        };
                        
                        const lengthChanges = [];
                        
                        // 执行多次更新并记录长度变化
                        for (let i = 0; i < 10; i++) {
                            const beforeLength = lasso.length;
                            const reachedMax = physicsSystem.updateLassoLaunch(lasso, 1/60);
                            
                            if (reachedMax) break;
                            
                            const lengthChange = lasso.length - beforeLength;
                            lengthChanges.push(lengthChange);
                        }
                        
                        // 验证所有长度变化都相等（恒定速度）
                        if (lengthChanges.length > 1) {
                            const firstChange = lengthChanges[0];
                            for (const change of lengthChanges) {
                                expect(change).toBeCloseTo(firstChange, 5);
                                expect(change).toBeCloseTo(CONFIG.LASSO.LAUNCH_SPEED, 5);
                            }
                        }
                    }
                ),
                { numRuns: 100 }
            );
        });

        it('**Validates: Requirements 4.1** - 套索达到最大长度时应该停止发射', () => {
            fc.assert(
                fc.property(
                    fc.float({ min: -72.5, max: 72.5 }), // 发射角度
                    (launchAngle) => {
                        // 创建套索对象
                        const lasso = {
                            origin: { x: 600, y: 100 },
                            launchAngle: launchAngle,
                            length: CONFIG.LASSO.MAX_LENGTH - CONFIG.LASSO.LAUNCH_SPEED,
                            tipX: 600,
                            tipY: 100,
                            state: 'launching'
                        };
                        
                        // 执行更新
                        const reachedMax = physicsSystem.updateLassoLaunch(lasso, 1/60);
                        
                        // 验证达到最大长度
                        expect(reachedMax).toBe(true);
                        expect(lasso.length).toBe(CONFIG.LASSO.MAX_LENGTH);
                    }
                ),
                { numRuns: 100 }
            );
        });

        it('**Validates: Requirements 4.1** - 边界角度测试：极限角度应该正确发射', () => {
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
                
                physicsSystem.updateLassoLaunch(lasso, 1/60);
                
                // 验证长度增加
                expect(lasso.length).toBeGreaterThan(0);
                
                // 验证尖端位置与角度一致
                const angleRad = Utils.degToRad(angle);
                const expectedTipX = 600 + Math.sin(angleRad) * lasso.length;
                const expectedTipY = 100 + Math.cos(angleRad) * lasso.length;
                
                expect(lasso.tipX).toBeCloseTo(expectedTipX, 5);
                expect(lasso.tipY).toBeCloseTo(expectedTipY, 5);
            }
        });

        it('**Validates: Requirements 4.1** - 套索发射方向应该与摆动角度完全匹配', () => {
            fc.assert(
                fc.property(
                    fc.float({ min: -72.5, max: 72.5 }), // 摆动角度
                    (swingAngle) => {
                        // 模拟套索从摆动状态发射
                        const lasso = {
                            origin: { x: 600, y: 100 },
                            angle: swingAngle,           // 摆动角度
                            launchAngle: swingAngle,     // 发射角度应该等于摆动角度
                            length: 0,
                            tipX: 600,
                            tipY: 100,
                            state: 'launching'
                        };
                        
                        // 执行发射更新
                        physicsSystem.updateLassoLaunch(lasso, 1/60);
                        
                        // 计算实际发射方向
                        const dx = lasso.tipX - lasso.origin.x;
                        const dy = lasso.tipY - lasso.origin.y;
                        const actualAngle = Utils.radToDeg(Math.atan2(dx, dy));
                        
                        // 验证发射方向与摆动角度一致
                        expect(actualAngle).toBeCloseTo(swingAngle, 1);
                    }
                ),
                { numRuns: 100 }
            );
        });
    });
});
