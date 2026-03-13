# 盗食小鼠 (Mouse Food Thief)

一款有趣的单人休闲游戏，玩家控制横梁上的小老鼠，通过摇摆套索捕获食物来获得卡路里。

## 游戏简介

小老鼠需要在45秒内收集足够的卡路里才能通关。游戏包含10个难度递增的关卡，玩家需要避开障碍物（蟑螂、蜘蛛、蚂蚁）并小心不要惊醒睡觉的猫！

## 游戏特色

- 🎮 10个难度递增的关卡
- 🧀 9种不同的食物类型
- 🐛 3种障碍物（蟑螂、蜘蛛、蚂蚁）
- 🐱 危险的猫咪
- 🛒 商店系统，可购买道具
- 🎨 可爱的卡通风格

## 如何开始

1. 直接在浏览器中打开 `index.html` 文件
2. 输入你的昵称
3. 开始游戏！

## 操作说明

- **空格键** 或 **鼠标点击**：释放套索
- **P键**：暂停游戏
- **1-4键**：使用道具
  - 1：剪刀（剪断套索）
  - 2：逗猫棒（安抚猫咪）
  - 3：大力药水（收回时间减半）
  - 4：幸运药水（卡路里翻倍）

## 游戏目标

在45秒内收集足够的卡路里：
- 第1关：100卡路里
- 第2关：150卡路里
- 第3关：300卡路里
- ...
- 第10关：1000卡路里

## 食物类型

| 食物 | 卡路里 | 收回时间 |
|------|--------|----------|
| 大奶酪 | 55 | 10秒 |
| 小奶酪 | 25 | 6秒 |
| 迷你奶酪 | 15 | 3秒 |
| 牛奶 | 30 | 8秒 |
| 花生 | 13 | 3秒 |
| 苹果 | 22 | 3秒 |
| 草莓 | 26 | 6秒 |
| 鱼肉 | 56 | 15秒 |
| 巧克力块 | 60 | 2秒 |

## 障碍物

- **蟑螂**：横向移动，套中后损失50卡路里
- **蜘蛛**：垂直移动，套中后浪费10秒时间
- **蚂蚁**：固定不动，套中后损失10卡路里
- **猫**：千万不要惊醒它，否则游戏结束！

## 商店道具

在每关之间可以购买道具：
- **剪刀**（10-50卡）：剪断当前套索，立即重试
- **逗猫棒**（20-60卡）：套中猫后自动使用，让猫重新入睡
- **大力药水**（15-30卡）：下次收回时间减半
- **幸运药水**（5-50卡）：下次捕获食物卡路里翻倍

## 技术栈

- HTML5 Canvas
- Vanilla JavaScript
- 无需构建工具，直接运行

## 项目结构

```
mouse-food-thief-game/
├── index.html              # 主HTML文件
├── README.md              # 项目说明
└── js/
    ├── config.js          # 游戏配置
    ├── utils.js           # 工具函数
    ├── physics.js         # 物理系统
    ├── collision.js       # 碰撞检测
    ├── audio.js           # 音频系统
    ├── input.js           # 输入系统
    ├── renderer.js        # 渲染系统
    ├── entities/          # 游戏实体
    │   ├── lasso.js       # 套索
    │   ├── mouse.js       # 小老鼠
    │   ├── food.js        # 食物
    │   ├── obstacle.js    # 障碍物
    │   └── cat.js         # 猫
    ├── managers/          # 管理器
    │   ├── score.js       # 分数管理
    │   ├── timer.js       # 计时器
    │   ├── item.js        # 道具管理
    │   ├── level.js       # 关卡管理
    │   └── shop.js        # 商店管理
    ├── states/            # 游戏状态
    │   ├── nicknameInput.js    # 昵称输入
    │   ├── levelPlaying.js     # 关卡游戏
    │   ├── levelPaused.js      # 暂停
    │   ├── levelSuccess.js     # 成功
    │   ├── levelFailed.js      # 失败
    │   ├── shop.js             # 商店
    │   └── gameComplete.js     # 游戏完成
    ├── stateManager.js    # 状态管理器
    ├── gameEngine.js      # 游戏引擎
    └── main.js            # 主入口
```

## 开发说明

游戏采用模块化设计，主要包含以下系统：

1. **游戏引擎层**：GameEngine、GameLoop、StateManager
2. **核心系统层**：PhysicsSystem、RenderSystem、AudioSystem、InputSystem、CollisionSystem
3. **游戏逻辑层**：LevelManager、ShopManager、ScoreManager、ItemManager
4. **游戏对象层**：Mouse、Lasso、Food、Obstacle、Cat

## 浏览器兼容性

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 许可证

MIT License

## 作者

由 Kiro AI 助手创建

## 致谢

感谢所有玩家的支持！祝你游戏愉快！🎮🐭
