// 道具管理器

class ItemManager {
    constructor() {
        this.inventory = {
            scissors: 0,
            catToy: 0,
            strengthPotion: 0,
            luckyPotion: 0
        };
        
        this.activeEffects = {
            strengthActive: false,
            luckyActive: false
        };
    }
    
    // 添加道具
    addItem(itemType) {
        if (this.inventory.hasOwnProperty(itemType)) {
            this.inventory[itemType]++;
            return true;
        }
        return false;
    }
    
    // 使用道具
    useItem(itemType) {
        if (!this.hasItem(itemType)) {
            return false;
        }
        
        this.inventory[itemType]--;
        
        // 应用道具效果
        if (itemType === 'strengthPotion') {
            this.activeEffects.strengthActive = true;
        } else if (itemType === 'luckyPotion') {
            this.activeEffects.luckyActive = true;
        }
        
        return true;
    }
    
    // 检查是否拥有道具
    hasItem(itemType) {
        return this.inventory[itemType] > 0;
    }
    
    // 获取道具数量
    getItemCount(itemType) {
        return this.inventory[itemType] || 0;
    }
    
    // 应用大力药水效果（减半收回时间）
    applyStrengthEffect(retractTime) {
        if (this.activeEffects.strengthActive) {
            this.activeEffects.strengthActive = false;
            return Math.floor(retractTime / 2);
        }
        return retractTime;
    }
    
    // 应用幸运药水效果（卡路里翻倍）
    applyLuckyEffect(calories, isFood) {
        if (this.activeEffects.luckyActive && isFood) {
            this.activeEffects.luckyActive = false;
            return calories * 2;
        }
        return calories;
    }
    
    // 重置效果
    resetEffects() {
        this.activeEffects.strengthActive = false;
        this.activeEffects.luckyActive = false;
    }
    
    // 获取库存
    getInventory() {
        return { ...this.inventory };
    }
}
