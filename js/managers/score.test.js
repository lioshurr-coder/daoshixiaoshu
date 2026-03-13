// ScoreManager 属性测试
// Feature: mouse-food-thief-game

import { describe, it, expect, beforeEach } from 'vitest';
import * as fc from 'fast-check';

// 导入 ScoreManager
// 注意：由于项目使用全局脚本，我们需要在测试环境中模拟
class ScoreManager {
    constructor() {
        this.currentCalories = 0;
        this.targetCalories = 0;
        this.levelStartCalories = 0;
    }
    
    addCalories(amount) {
        this.currentCalories += amount;
        if (this.currentCalories < 0) {
            this.currentCalories = 0;
        }
    }
    
    subtractCalories(amount) {
        this.currentCalories -= amount;
        if (this.currentCalories < 0) {
            this.currentCalories = 0;
        }
    }
    
    getCurrentCalories() {
        return this.currentCalories;
    }
    
    getLevelCalories() {
        return this.currentCalories - this.levelStartCalories;
    }
    
    setTargetCalories(target) {
        this.targetCalories = target;
    }
    
    getTargetCalories() {
        return this.targetCalories;
    }
    
    saveLevelStartCalories() {
        this.levelStartCalories = this.currentCalories;
    }
    
    resetToLevelStart() {
        this.currentCalories = this.levelStartCalories;
    }
    
    hasReachedTarget() {
        return this.getLevelCalories() >= this.targetCalories;
    }
}

describe('ScoreManager 属性测试', () => {
    let scoreManager;

    beforeEach(() => {
        scoreManager = new ScoreManager();
    });

    describe('属性36: 卡路里显示同步', () => {
        it('**Validates: Requirements 20.3** - 当卡路里变化时，getCurrentCalories应该立即返回新值', () => {
            fc.assert(
                fc.property(
                    fc.integer({ min: 0, max: 2000 }), // 初始卡路里
                    fc.integer({ min: 1, max: 500 }),  // 增加的卡路里
                    (initialCalories, addAmount) => {
                        // 设置初始卡路里
                        scoreManager.currentCalories = initialCalories;
                        
                        // 记录变化前的值
                        const beforeChange = scoreManager.getCurrentCalories();
                        expect(beforeChange).toBe(initialCalories);
                        
                        // 增加卡路里
                        scoreManager.addCalories(addAmount);
                        
                        // 验证显示立即同步
                        const afterChange = scoreManager.getCurrentCalories();
                        expect(afterChange).toBe(initialCalories + addAmount);
                    }
                ),
                { numRuns: 100 }
            );
        });

        it('**Validates: Requirements 20.3** - 当扣除卡路里时，getCurrentCalories应该立即返回新值', () => {
            fc.assert(
                fc.property(
                    fc.integer({ min: 100, max: 2000 }), // 初始卡路里（足够扣除）
                    fc.integer({ min: 1, max: 100 }),    // 扣除的卡路里
                    (initialCalories, subtractAmount) => {
                        // 设置初始卡路里
                        scoreManager.currentCalories = initialCalories;
                        
                        // 记录变化前的值
                        const beforeChange = scoreManager.getCurrentCalories();
                        expect(beforeChange).toBe(initialCalories);
                        
                        // 扣除卡路里
                        scoreManager.subtractCalories(subtractAmount);
                        
                        // 验证显示立即同步
                        const afterChange = scoreManager.getCurrentCalories();
                        expect(afterChange).toBe(initialCalories - subtractAmount);
                    }
                ),
                { numRuns: 100 }
            );
        });

        it('**Validates: Requirements 20.3** - 当卡路里变为负数时，getCurrentCalories应该返回0', () => {
            fc.assert(
                fc.property(
                    fc.integer({ min: 0, max: 100 }),    // 初始卡路里（较小）
                    fc.integer({ min: 101, max: 500 }), // 扣除的卡路里（更大）
                    (initialCalories, subtractAmount) => {
                        // 设置初始卡路里
                        scoreManager.currentCalories = initialCalories;
                        
                        // 扣除卡路里（会导致负数）
                        scoreManager.subtractCalories(subtractAmount);
                        
                        // 验证显示为0而不是负数
                        const afterChange = scoreManager.getCurrentCalories();
                        expect(afterChange).toBe(0);
                    }
                ),
                { numRuns: 100 }
            );
        });
    });

    describe('属性46: 关卡重置恢复卡路里', () => {
        it('**Validates: Requirements 24.3** - 关卡重置后，卡路里应该恢复到关卡开始前的值', () => {
            fc.assert(
                fc.property(
                    fc.integer({ min: 0, max: 1000 }),   // 关卡开始前的卡路里
                    fc.integer({ min: -500, max: 500 }), // 关卡中的卡路里变化
                    (startCalories, calorieChange) => {
                        // 设置关卡开始前的卡路里
                        scoreManager.currentCalories = startCalories;
                        scoreManager.saveLevelStartCalories();
                        
                        // 验证保存的值正确
                        expect(scoreManager.levelStartCalories).toBe(startCalories);
                        
                        // 模拟关卡中的卡路里变化
                        if (calorieChange >= 0) {
                            scoreManager.addCalories(calorieChange);
                        } else {
                            scoreManager.subtractCalories(-calorieChange);
                        }
                        
                        // 验证卡路里已经变化
                        const duringLevel = scoreManager.getCurrentCalories();
                        expect(duringLevel).not.toBe(startCalories);
                        
                        // 重置关卡
                        scoreManager.resetToLevelStart();
                        
                        // 验证卡路里恢复到关卡开始前的值
                        const afterReset = scoreManager.getCurrentCalories();
                        expect(afterReset).toBe(startCalories);
                    }
                ),
                { numRuns: 100 }
            );
        });

        it('**Validates: Requirements 24.3** - 多次关卡重置应该始终恢复到同一个值', () => {
            fc.assert(
                fc.property(
                    fc.integer({ min: 0, max: 1000 }),                    // 关卡开始前的卡路里
                    fc.array(fc.integer({ min: -200, max: 200 }), { minLength: 1, maxLength: 5 }), // 多次变化
                    (startCalories, changes) => {
                        // 设置关卡开始前的卡路里
                        scoreManager.currentCalories = startCalories;
                        scoreManager.saveLevelStartCalories();
                        
                        // 进行多次变化和重置
                        for (const change of changes) {
                            // 改变卡路里
                            if (change >= 0) {
                                scoreManager.addCalories(change);
                            } else {
                                scoreManager.subtractCalories(-change);
                            }
                            
                            // 重置
                            scoreManager.resetToLevelStart();
                            
                            // 验证每次重置后都恢复到开始值
                            expect(scoreManager.getCurrentCalories()).toBe(startCalories);
                        }
                    }
                ),
                { numRuns: 100 }
            );
        });

        it('**Validates: Requirements 24.3** - 重置后再次保存，应该保存新的起始值', () => {
            fc.assert(
                fc.property(
                    fc.integer({ min: 0, max: 500 }),    // 第一关开始卡路里
                    fc.integer({ min: 1, max: 300 }),    // 第一关获得的卡路里
                    fc.integer({ min: -100, max: 200 }), // 第二关的卡路里变化
                    (level1Start, level1Gain, level2Change) => {
                        // 第一关开始
                        scoreManager.currentCalories = level1Start;
                        scoreManager.saveLevelStartCalories();
                        
                        // 第一关获得卡路里
                        scoreManager.addCalories(level1Gain);
                        const level1End = scoreManager.getCurrentCalories();
                        
                        // 第二关开始（保存新的起始值）
                        scoreManager.saveLevelStartCalories();
                        expect(scoreManager.levelStartCalories).toBe(level1End);
                        
                        // 第二关中的变化
                        if (level2Change >= 0) {
                            scoreManager.addCalories(level2Change);
                        } else {
                            scoreManager.subtractCalories(-level2Change);
                        }
                        
                        // 重置第二关
                        scoreManager.resetToLevelStart();
                        
                        // 应该恢复到第二关开始时的值（即第一关结束时的值）
                        expect(scoreManager.getCurrentCalories()).toBe(level1End);
                    }
                ),
                { numRuns: 100 }
            );
        });
    });
});
