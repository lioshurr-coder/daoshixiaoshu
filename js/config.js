// 游戏配置和常量定义

const CONFIG = {
    // Canvas配置 - 调整为更大的尺寸以显示所有UI元素
    CANVAS: {
        WIDTH: 1200,
        HEIGHT: 850
    },
    
    // 场景配置
    SCENE: {
        BEAM_Y: 100, // 横梁位置在页面1/8处 (800/8 = 100)
        BEAM_HEIGHT: 20,
        GROUND_Y: 750,
        GROUND_HEIGHT: 50
    },
    
    // 套索配置
    LASSO: {
        SWING_ANGLE_RANGE: 145, // 总摆动角度
        SWING_SPEED: 2, // 角速度(度/帧)
        LAUNCH_SPEED: 8, // 发射速度
        RETRACT_SPEED_BASE: 5, // 基础收回速度
        EMPTY_RETRACT_TIME: 1800, // 空套索收回时间(毫秒)
        MAX_LENGTH: 900 // 最大长度,达到此长度自动收回
    },
    
    // 家具配置 - 调整位置以适应新的画布高度
    FURNITURE: [
        { type: 'sofa', x: 100, y: 640, width: 200, height: 110, color: '#8B4513' },
        { type: 'fridge', x: 340, y: 530, width: 140, height: 220, color: '#C0C0C0' },
        { type: 'cabinet', x: 520, y: 580, width: 120, height: 170, color: '#D2691E' },
        { type: 'table', x: 680, y: 640, width: 180, height: 110, color: '#A0522D' },
        { type: 'washer', x: 900, y: 580, width: 100, height: 170, color: '#DCDCDC' },
        { type: 'tv', x: 200, y: 700, width: 120, height: 50, color: '#000000' }
    ],
    
    // 猫配置 - 调整位置以适应新的画布高度
    CAT: {
        X: 1050,
        Y: 680,
        WIDTH: 90,
        HEIGHT: 70,
        ANGER_DELAY: 2000 // 暴怒延迟(毫秒)
    }
};

// 食物类型配置 - 食物整体放大1.5倍
const FOOD_TYPES = {
    bigCheese: { name: '大奶酪', calories: 55, retractTime: 6000, color: '#FFD700', size: 75 },
    smallCheese: { name: '小奶酪', calories: 25, retractTime: 3600, color: '#FFA500', size: 57 },
    miniCheese: { name: '迷你奶酪', calories: 15, retractTime: 1800, color: '#FFFF00', size: 42 },
    milk: { name: '牛奶', calories: 30, retractTime: 4800, color: '#FFFFFF', size: 68 },
    peanut: { name: '花生', calories: 13, retractTime: 1800, color: '#D2691E', size: 33 },
    apple: { name: '苹果', calories: 22, retractTime: 1800, color: '#FF0000', size: 48 },
    strawberry: { name: '草莓', calories: 26, retractTime: 3600, color: '#FF1493', size: 42 },
    fish: { name: '鱼肉', calories: 56, retractTime: 9000, color: '#4682B4', size: 82 },
    chocolate: { name: '巧克力块', calories: 60, retractTime: 1200, color: '#8B4513', size: 57 }
};

// 关卡配置 - 三个关卡,难度递增
const LEVEL_CONFIGS = [
    {
        levelNumber: 1,
        targetCalories: 100,
        timeLimit: 66,
        foodCount: 15,
        cheeseRatio: 'mixed', // 混合食物类型
        obstacles: { cat: true, ants: 0, cockroaches: 0, spiders: 0 }
    },
    {
        levelNumber: 2,
        targetCalories: 300,
        timeLimit: 66,
        foodCount: 15,
        cheeseRatio: 'high', // 奶酪占比最多
        obstacles: { cat: true, ants: 2, cockroaches: 2, spiders: 2 }
    },
    {
        levelNumber: 3,
        targetCalories: 800,
        timeLimit: 66,
        foodCount: 12,
        cheeseRatio: 'medium', // 奶酪占比适中
        obstacles: { cat: true, ants: 3, cockroaches: 2, spiders: 2 }
    }
];

// 道具配置
const ITEM_CONFIGS = {
    scissors: {
        type: 'scissors',
        name: '剪刀',
        priceRange: { min: 10, max: 50 },
        description: '剪断套索,立即重试'
    },
    catToy: {
        type: 'catToy',
        name: '逗猫棒',
        priceRange: { min: 20, max: 60 },
        description: '安抚愤怒的猫'
    },
    strengthPotion: {
        type: 'strengthPotion',
        name: '大力药水',
        priceRange: { min: 15, max: 30 },
        description: '下次收回时间减半'
    },
    luckyPotion: {
        type: 'luckyPotion',
        name: '幸运药水',
        priceRange: { min: 5, max: 50 },
        description: '下次捕获食物卡路里翻倍'
    }
};

// 障碍物配置
const OBSTACLE_CONFIGS = {
    cockroach: {
        type: 'cockroach',
        speedMultiplier: 2,
        retractTime: 3000,
        caloriesPenalty: 50,
        color: '#8B4513',
        size: 28
    },
    spider: {
        type: 'spider',
        speedMultiplier: 0.5,
        retractTime: 6000,
        caloriesPenalty: 0,
        color: '#000000',
        size: 32
    },
    ant: {
        type: 'ant',
        speedMultiplier: 0,
        retractTime: 2400,
        caloriesPenalty: 10,
        color: '#654321',
        size: 15
    }
};
