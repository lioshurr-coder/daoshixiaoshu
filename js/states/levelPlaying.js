// 关卡游戏状态

class LevelPlayingState {
    constructor(gameEngine) {
        this.gameEngine = gameEngine;
        this.mouse = new Mouse(CONFIG.CANVAS.WIDTH / 2, CONFIG.SCENE.BEAM_Y + 10);
        this.lasso = new Lasso(CONFIG.CANVAS.WIDTH / 2, CONFIG.SCENE.BEAM_Y + CONFIG.SCENE.BEAM_HEIGHT);
        
        // 从关卡配置中获取时间限制
        const levelConfig = this.gameEngine.levelManager.getLevelConfig();
        const timeLimit = levelConfig ? levelConfig.timeLimit : 66;
        console.log(`[Timer] 关卡时间限制: ${timeLimit}秒, levelConfig:`, levelConfig);
        this.timer = new Timer(timeLimit);
        
        this.pauseButton = {
            x: CONFIG.CANVAS.WIDTH - 110,
            y: 20,
            width: 90,
            height: 40,
            text: '暂停',
            color: '#FF9800'
        };
        
        this.setupInput();
        this.timer.start();
        
        // 保存本关开始时的卡路里（用于计算本关获得的卡路里）
        this.gameEngine.scoreManager.saveLevelStartCalories();
        
        // 确保关卡已加载
        if (levelConfig) {
            this.gameEngine.scoreManager.setTargetCalories(levelConfig.targetCalories);
        } else {
            console.error('Level config not loaded!');
        }
    }
    
    setupInput() {
        // 空格键释放套索
        this.keyDownHandler = (key) => {
            if (key === ' ' || key === 'Spacebar') {
                if (this.lasso.state === 'swinging') {
                    this.lasso.launch();
                    this.gameEngine.audioSystem.playSound('lassoLaunch');
                }
            } else if (key === 'r' || key === 'R') {
                // R键：紧急强制收回绳索
                if (this.lasso.state !== 'swinging') {
                    console.log('Emergency retract triggered by user');
                    this.lasso.forceRetract();
                }
            } else if (key === 'p' || key === 'P') {
                this.gameEngine.setState('levelPaused');
            } else if (key >= '1' && key <= '4') {
                // 使用道具快捷键
                const items = ['scissors', 'catToy', 'strengthPotion', 'luckyPotion'];
                const itemIndex = parseInt(key) - 1;
                if (itemIndex < items.length) {
                    this.useItem(items[itemIndex]);
                }
            }
        };
        
        this.gameEngine.inputSystem.onKeyDown(this.keyDownHandler);
        
        // 鼠标点击
        this.clickHandler = (x, y) => {
            // 检查暂停按钮
            if (Utils.pointInRect(x, y, this.pauseButton)) {
                this.gameEngine.setState('levelPaused');
            }
            // 点击释放套索
            else if (this.lasso.state === 'swinging') {
                this.lasso.launch();
                this.gameEngine.audioSystem.playSound('lassoLaunch');
            }
        };
        
        this.gameEngine.inputSystem.onMouseClick(this.clickHandler);
    }
    
    useItem(itemType) {
        if (itemType === 'scissors') {
            if (this.gameEngine.itemManager.hasItem('scissors')) {
                this.gameEngine.itemManager.useItem('scissors');
                this.lasso.cut();
            }
        } else if (itemType === 'strengthPotion' || itemType === 'luckyPotion') {
            this.gameEngine.itemManager.useItem(itemType);
        }
    }
    
    update(deltaTime) {
        // 更新计时器
        if (this.timer.isTimeUp()) {
            this.checkGameOver();
            return;
        }
        
        // 安全检查：监控绳索状态，防止卡住
        if (this.lasso.state === 'launching' || this.lasso.state === 'retracting') {
            // 如果绳索在非摆动状态超过15秒，强制收回
            if (!this.lassoStateTimer) {
                this.lassoStateTimer = Date.now();
            } else if (Date.now() - this.lassoStateTimer > 15000) {
                console.warn('Lasso stuck detected, forcing emergency retract');
                this.lasso.forceRetract();
                this.lassoStateTimer = null;
            }
        } else {
            this.lassoStateTimer = null;
        }
        
        // 更新老鼠
        this.mouse.update(deltaTime);
        
        // 更新套索
        const capturedEntity = this.lasso.update(deltaTime, this.gameEngine.physicsSystem);
        
        // 如果套索收回完成且捕获了实体
        if (capturedEntity) {
            this.handleCapturedEntity(capturedEntity);
        }
        
        // 检查套索碰撞 - 只检查实体碰撞（食物、障碍物、猫）
        // 套索可以穿过家具、墙壁、地面
        if (this.lasso.state === 'launching') {
            // 检查是否接触地面
            if (this.gameEngine.physicsSystem.checkGroundCollision(this.lasso, CONFIG.SCENE.GROUND_Y)) {
                // 接触地面，3秒内收回
                this.lasso.retract(null, CONFIG.LASSO.EMPTY_RETRACT_TIME);
            } else {
                // 只检查与实体碰撞（食物、障碍物、猫）
                const entities = this.gameEngine.levelManager.getAllEntities();
                const hitEntity = this.gameEngine.collisionSystem.checkLassoCollisions(this.lasso, entities);
                
                if (hitEntity) {
                    // 碰到食物或障碍物时，带着它们一起收回
                    this.handleEntityHit(hitEntity);
                }
            }
            // 注意：
            // - 达到最大长度的情况已经在lasso.update()中处理
            // - 超时3秒的情况已经在lasso.update()中处理
            // - 套索可以穿过家具、墙壁，不会被阻挡
        }
        
        // 更新障碍物
        for (const obstacle of this.gameEngine.levelManager.obstacles) {
            obstacle.update(deltaTime);
        }
        
        // 更新猫
        if (this.gameEngine.levelManager.cat) {
            this.gameEngine.levelManager.cat.update(deltaTime);
            
            // 检查猫是否跳跃（游戏失败）
            if (this.gameEngine.levelManager.cat.state === 'jumping') {
                this.gameEngine.setState('levelFailed', { reason: 'cat' });
            }
        }
        
        // 移除即时胜利检查 - 玩家必须等到时间结束才能进入下一关
        // 即使达到目标分数，也继续游戏，让玩家可以累积更多卡路里
    }
    
    handleEntityHit(entity) {
        this.gameEngine.audioSystem.playSound('capture');
        
        // 检查是否是猫
        if (entity.entityType === 'cat') {
            // 检查是否有逗猫棒
            if (this.gameEngine.itemManager.hasItem('catToy')) {
                this.gameEngine.itemManager.useItem('catToy');
                entity.sleep();
                this.lasso.retract(null, CONFIG.LASSO.EMPTY_RETRACT_TIME);
            } else {
                entity.wakeUp();
                this.lasso.retract(null, CONFIG.LASSO.EMPTY_RETRACT_TIME);
            }
        } else {
            // 应用大力药水效果
            let retractTime = entity.retractTime;
            retractTime = this.gameEngine.itemManager.applyStrengthEffect(retractTime);
            
            this.lasso.retract(entity, retractTime);
        }
    }
    
    handleCapturedEntity(entity) {
        if (entity.entityType === 'food') {
            // 应用幸运药水效果
            let calories = entity.calories;
            calories = this.gameEngine.itemManager.applyLuckyEffect(calories, true);
            
            this.gameEngine.scoreManager.addCalories(calories);
            this.gameEngine.levelManager.removeEntity(entity);
            
        } else if (entity.entityType === 'obstacle') {
            // 障碍物扣除卡路里
            this.gameEngine.scoreManager.subtractCalories(entity.caloriesPenalty);
            this.gameEngine.levelManager.removeEntity(entity);
        }
    }
    
    checkGameOver() {
        if (this.gameEngine.scoreManager.hasReachedTarget()) {
            this.gameEngine.setState('levelSuccess');
        } else {
            this.gameEngine.setState('levelFailed', { reason: 'time' });
        }
    }
    
    render(renderer) {
        renderer.clear();
        renderer.renderBackground();
        renderer.renderFurniture();
        
        // 渲染食物
        for (const food of this.gameEngine.levelManager.foods) {
            food.render(renderer.ctx);
        }
        
        // 渲染障碍物
        for (const obstacle of this.gameEngine.levelManager.obstacles) {
            obstacle.render(renderer.ctx);
        }
        
        // 渲染猫
        if (this.gameEngine.levelManager.cat) {
            this.gameEngine.levelManager.cat.render(renderer.ctx);
        }
        
        // 渲染套索
        this.lasso.render(renderer.ctx);
        
        // 渲染老鼠
        this.mouse.render(renderer.ctx);
        
        // 渲染UI
        renderer.renderUI({
            currentCalories: this.gameEngine.scoreManager.getCurrentCalories(),
            targetCalories: this.gameEngine.scoreManager.getTargetCalories(),
            remainingTime: this.timer.getRemainingTime(),
            level: this.gameEngine.levelManager.getCurrentLevel(),
            nickname: this.gameEngine.playerNickname,
            inventory: this.gameEngine.itemManager.getInventory()
        });
        
        // 渲染暂停按钮
        renderer.renderButton(this.pauseButton);
    }
    
    cleanup() {
        this.timer.stop();
        if (this.keyDownHandler) {
            this.gameEngine.inputSystem.removeKeyDownCallback(this.keyDownHandler);
        }
        if (this.clickHandler) {
            this.gameEngine.inputSystem.removeMouseClickCallback(this.clickHandler);
        }
    }
}
