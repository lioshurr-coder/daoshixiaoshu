// 分数管理器

class ScoreManager {
    constructor() {
        this.currentCalories = 0; // 累积的总卡路里
        this.targetCalories = 0; // 本关目标卡路里
        this.levelStartCalories = 0; // 本关开始时的卡路里
    }
    
    // 添加卡路里
    addCalories(amount) {
        this.currentCalories += amount;
        if (this.currentCalories < 0) {
            this.currentCalories = 0;
        }
    }
    
    // 扣除卡路里
    subtractCalories(amount) {
        this.currentCalories -= amount;
        if (this.currentCalories < 0) {
            this.currentCalories = 0;
        }
    }
    
    // 获取当前累积的总卡路里
    getCurrentCalories() {
        return this.currentCalories;
    }
    
    // 获取本关获得的卡路里
    getLevelCalories() {
        return this.currentCalories - this.levelStartCalories;
    }
    
    // 设置目标卡路里（本关需要获得的卡路里）
    setTargetCalories(target) {
        this.targetCalories = target;
    }
    
    // 获取目标卡路里
    getTargetCalories() {
        return this.targetCalories;
    }
    
    // 保存关卡开始时的卡路里
    saveLevelStartCalories() {
        this.levelStartCalories = this.currentCalories;
    }
    
    // 重置到关卡开始时的卡路里（用于重试）
    resetToLevelStart() {
        this.currentCalories = this.levelStartCalories;
    }
    
    // 检查是否达到本关目标（累积卡路里 >= 目标分数即可通关）
    hasReachedTarget() {
        return this.currentCalories >= this.targetCalories;
    }
}
