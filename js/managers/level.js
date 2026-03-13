// 关卡管理器

class LevelManager {
    constructor() {
        this.currentLevel = 1;
        this.levelConfig = null;
        this.foods = [];
        this.obstacles = [];
        this.cat = null;
        this.levelLayouts = {}; // 存储每个关卡的固定布局
    }
    
    // 加载关卡
    loadLevel(levelNumber) {
        this.currentLevel = levelNumber;
        this.levelConfig = LEVEL_CONFIGS[levelNumber - 1];
        
        if (!this.levelConfig) {
            console.error('Level config not found:', levelNumber);
            return false;
        }
        
        // 如果该关卡已有固定布局，使用固定布局；否则生成新布局并保存
        if (this.levelLayouts[levelNumber]) {
            this.loadFixedLayout(levelNumber);
        } else {
            this.generateNewLayout(levelNumber);
        }
        
        return true;
    }
    
    // 生成新布局并保存
    generateNewLayout(levelNumber) {
            // 使用关卡编号作为随机种子，确保同一关卡布局固定
            this.seedRandom(levelNumber * 12345);

            this.generateFoods();
            this.generateObstacles();

            // 计算并设置绳索长度
            this.calculateAndSetLassoLength();

            // 保存布局
            this.levelLayouts[levelNumber] = {
                foods: this.foods.map(f => ({ type: f.type, x: f.x, y: f.y })),
                obstacles: this.obstacles.map(o => ({ 
                    type: o.constructor.name, 
                    x: o.x, 
                    y: o.y,
                    direction: o.direction || 1
                })),
                hasCat: this.cat !== null
            };
        }
    
    // 加载固定布局
    loadFixedLayout(levelNumber) {
            const layout = this.levelLayouts[levelNumber];

            // 重建食物
            this.foods = layout.foods.map(f => new Food(f.type, f.x, f.y));

            // 重建障碍物
            this.obstacles = [];
            for (const o of layout.obstacles) {
                if (o.type === 'Ant') {
                    this.obstacles.push(new Ant(o.x, o.y));
                } else if (o.type === 'Cockroach') {
                    const cockroach = new Cockroach(o.x, o.y);
                    cockroach.direction = o.direction;
                    this.obstacles.push(cockroach);
                } else if (o.type === 'Spider') {
                    const spider = new Spider(o.x, o.y);
                    spider.direction = o.direction;
                    this.obstacles.push(spider);
                }
            }

            // 重建猫
            if (layout.hasCat) {
                this.cat = new Cat(CONFIG.CAT.X, CONFIG.CAT.Y);
            } else {
                this.cat = null;
            }

            // 计算并设置绳索长度
            this.calculateAndSetLassoLength();
        }
    
    // 简单的伪随机数生成器（用于固定布局）
    seedRandom(seed) {
        this._seed = seed;
    }
    
    seededRandom() {
        this._seed = (this._seed * 9301 + 49297) % 233280;
        return this._seed / 233280;
    }
    
    seededRandomInt(min, max) {
        return Math.floor(this.seededRandom() * (max - min + 1)) + min;
    }
    
    seededRandomChoice(array) {
        return array[this.seededRandomInt(0, array.length - 1)];
    }
    
    // 生成食物
    generateFoods() {
        this.foods = [];
        const count = this.levelConfig.foodCount;
        const cheeseRatio = this.levelConfig.cheeseRatio;
        
        // 确定奶酪数量
        let cheeseCount = 0;
        if (cheeseRatio === 'high') {
            cheeseCount = Math.floor(count * 0.7); // 70%奶酪
        } else if (cheeseRatio === 'medium') {
            cheeseCount = Math.floor(count * 0.4); // 40%奶酪
        } else if (cheeseRatio === 'mixed') {
            cheeseCount = Math.floor(count * 0.3); // 30%奶酪，混合类型
        }
        
        const cheeseTypes = ['bigCheese', 'smallCheese', 'miniCheese'];
        const otherTypes = ['milk', 'peanut', 'apple', 'strawberry', 'fish', 'chocolate'];
        
        // 生成奶酪
        for (let i = 0; i < cheeseCount; i++) {
            const type = this.seededRandomChoice(cheeseTypes);
            const pos = this.getValidFoodPosition();
            this.foods.push(new Food(type, pos.x, pos.y));
        }
        
        // 生成其他食物
        for (let i = cheeseCount; i < count; i++) {
            const type = this.seededRandomChoice(otherTypes);
            const pos = this.getValidFoodPosition();
            this.foods.push(new Food(type, pos.x, pos.y));
        }
    }
    
    // 获取有效的食物位置（在家具上或地面）
    getValidFoodPosition() {
        const maxAttempts = 50;
        
        for (let attempt = 0; attempt < maxAttempts; attempt++) {
            let x, y;
            
            // 50%概率在家具上，50%在地面
            if (this.seededRandom() > 0.5 && CONFIG.FURNITURE.length > 0) {
                // 在家具上
                const furniture = this.seededRandomChoice(CONFIG.FURNITURE);
                x = furniture.x + this.seededRandomInt(20, furniture.width - 20);
                y = furniture.y - 20; // 在家具顶部
            } else {
                // 在地面上
                x = this.seededRandomInt(50, CONFIG.CANVAS.WIDTH - 50);
                y = CONFIG.SCENE.GROUND_Y - 20;
            }
            
            // 检查是否与现有食物重叠
            let overlap = false;
            for (const food of this.foods) {
                if (Utils.distance(x, y, food.x, food.y) < 50) {
                    overlap = true;
                    break;
                }
            }
            
            if (!overlap) {
                return { x, y };
            }
        }
        
        // 如果找不到合适位置，返回随机位置
        return {
            x: this.seededRandomInt(100, CONFIG.CANVAS.WIDTH - 100),
            y: this.seededRandomInt(CONFIG.SCENE.BEAM_Y + 150, CONFIG.SCENE.GROUND_Y - 50)
        };
    }
    
    // 生成障碍物
    generateObstacles() {
        this.obstacles = [];
        const config = this.levelConfig.obstacles;
        
        // 生成猫
        if (config.cat) {
            this.cat = new Cat(CONFIG.CAT.X, CONFIG.CAT.Y);
        } else {
            this.cat = null;
        }
        
        // 生成蚂蚁
        for (let i = 0; i < config.ants; i++) {
            const pos = this.getValidObstaclePosition('ant');
            this.obstacles.push(new Ant(pos.x, pos.y));
        }
        
        // 生成蟑螂
        for (let i = 0; i < config.cockroaches; i++) {
            const y = CONFIG.SCENE.GROUND_Y - 30;
            const x = this.seededRandomInt(100, CONFIG.CANVAS.WIDTH - 100);
            this.obstacles.push(new Cockroach(x, y));
        }
        
        // 生成蜘蛛
        for (let i = 0; i < config.spiders; i++) {
            const x = this.seededRandomInt(50, 150); // 左侧墙壁
            const y = this.seededRandomInt(CONFIG.SCENE.BEAM_Y + 100, CONFIG.SCENE.GROUND_Y - 100);
            this.obstacles.push(new Spider(x, y));
        }
    }
    
    // 获取有效的障碍物位置
    getValidObstaclePosition(type) {
        if (type === 'ant') {
            // 蚂蚁可以在任意位置
            return {
                x: this.seededRandomInt(100, CONFIG.CANVAS.WIDTH - 100),
                y: this.seededRandomInt(CONFIG.SCENE.BEAM_Y + 150, CONFIG.SCENE.GROUND_Y - 50)
            };
        }
        
        return { x: 0, y: 0 };
    }
    
    // 获取当前关卡
    getCurrentLevel() {
        return this.currentLevel;
    }
    
    // 获取关卡配置
    getLevelConfig() {
        return this.levelConfig;
    }
    
    // 下一关
    nextLevel() {
        if (this.currentLevel < LEVEL_CONFIGS.length) {
            return this.loadLevel(this.currentLevel + 1);
        }
        return false;
    }
    
    // 重置关卡
    resetLevel() {
        return this.loadLevel(this.currentLevel);
    }
    
    // 获取所有实体（用于碰撞检测）
    getAllEntities() {
        const entities = [...this.foods, ...this.obstacles];
        if (this.cat) {
            entities.push(this.cat);
        }
        return entities;
    }
    
    // 移除实体
    removeEntity(entity) {
        if (entity.entityType === 'food') {
            const index = this.foods.indexOf(entity);
            if (index > -1) {
                this.foods.splice(index, 1);
            }
        } else if (entity.entityType === 'obstacle') {
            const index = this.obstacles.indexOf(entity);
            if (index > -1) {
                this.obstacles.splice(index, 1);
            }
        }
    }


    // 计算并设置绳索长度以确保能触及所有食物
    calculateAndSetLassoLength() {
        if (this.foods.length === 0) {
            return;
        }

        // 横梁位置
        const beamY = CONFIG.SCENE.BEAM_Y;

        // 计算到每个食物的最大距离
        let maxDistance = 0;

        for (const food of this.foods) {
            // 计算从横梁中心到食物的距离
            // 考虑横向和纵向距离
            const horizontalDistance = Math.abs(food.x - CONFIG.CANVAS.WIDTH / 2);
            const verticalDistance = food.y - beamY;

            // 使用勾股定理计算实际需要的绳索长度
            const distance = Math.sqrt(horizontalDistance * horizontalDistance + verticalDistance * verticalDistance);

            if (distance > maxDistance) {
                maxDistance = distance;
            }
        }

        // 添加安全余量（食物大小的一半 + 额外50像素）
        const maxFoodSize = Math.max(...Object.values(FOOD_TYPES).map(f => f.size));
        const safetyMargin = maxFoodSize / 2 + 50;
        const requiredLength = Math.ceil(maxDistance + safetyMargin);

        // 更新配置中的绳索长度
        CONFIG.LASSO.MAX_LENGTH = requiredLength;

        console.log(`Level ${this.currentLevel}: Calculated lasso length = ${requiredLength} (max distance: ${Math.ceil(maxDistance)})`);
    }
}
