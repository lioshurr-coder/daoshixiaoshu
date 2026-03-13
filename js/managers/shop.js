// 商店管理器

class ShopManager {
    constructor() {
        this.availableItems = [];
        this.itemsGenerated = false; // 标记是否已生成道具
    }
    
    // 生成商店道具（随机价格）- 只在第一次调用时生成
    generateShopItems() {
        // 如果已经生成过，直接返回现有列表
        if (this.itemsGenerated) {
            return this.availableItems;
        }
        
        this.availableItems = [];
        
        for (const config of Object.values(ITEM_CONFIGS)) {
            const price = Utils.randomInt(config.priceRange.min, config.priceRange.max);
            this.availableItems.push({
                type: config.type,
                name: config.name,
                price: price,
                description: config.description
            });
        }
        
        this.itemsGenerated = true; // 标记已生成
        return this.availableItems;
    }
    
    // 购买道具
    purchaseItem(itemType, playerCalories) {
        const itemIndex = this.availableItems.findIndex(i => i.type === itemType);
        
        if (itemIndex === -1) {
            return { success: false, message: '道具不存在' };
        }
        
        const item = this.availableItems[itemIndex];
        
        if (playerCalories < item.price) {
            return { success: false, message: '卡路里不足' };
        }
        
        // 购买成功后从可用列表中移除（永久移除，不会再出现）
        this.availableItems.splice(itemIndex, 1);
        
        return {
            success: true,
            item: item,
            cost: item.price
        };
    }
    
    // 获取可用道具列表
    getAvailableItems() {
        return this.availableItems;
    }
}
