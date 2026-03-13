// 昵称输入状态

class NicknameInputState {
    constructor(gameEngine) {
        this.gameEngine = gameEngine;
        this.nickname = '';
        this.inputBox = {
            x: CONFIG.CANVAS.WIDTH / 2 - 200,
            y: CONFIG.CANVAS.HEIGHT / 2 - 25,
            width: 400,
            height: 50,
            focused: true,
            value: ''
        };
        this.submitButton = {
            x: CONFIG.CANVAS.WIDTH / 2 - 100,
            y: CONFIG.CANVAS.HEIGHT / 2 + 50,
            width: 200,
            height: 50,
            text: '开始游戏',
            color: '#4CAF50'
        };
        this.errorMessage = '';
        
        this.setupInput();
    }
    
    setupInput() {
        // 创建隐藏的输入框来处理中文输入
        this.hiddenInput = document.createElement('input');
        this.hiddenInput.type = 'text';
        this.hiddenInput.maxLength = 20;
        this.hiddenInput.style.position = 'absolute';
        this.hiddenInput.style.left = '-9999px';
        this.hiddenInput.id = 'hiddenNicknameInput';
        document.body.appendChild(this.hiddenInput);
        
        // 自动聚焦到隐藏输入框
        this.hiddenInput.focus();
        
        // 监听隐藏输入框的输入事件
        this.inputHandler = () => {
            this.inputBox.value = this.hiddenInput.value;
            this.errorMessage = ''; // 清除错误消息
        };
        this.hiddenInput.addEventListener('input', this.inputHandler);
        
        // 监听键盘输入
        this.keyDownHandler = (key) => {
            if (key === 'Enter') {
                this.submit();
            }
        };
        
        this.gameEngine.inputSystem.onKeyDown(this.keyDownHandler);
        
        // 监听鼠标点击
        this.clickHandler = (x, y) => {
            // 检查是否点击输入框区域
            if (Utils.pointInRect(x, y, this.inputBox)) {
                this.hiddenInput.focus();
            }
            // 检查是否点击提交按钮
            else if (Utils.pointInRect(x, y, this.submitButton)) {
                this.submit();
            }
        };
        
        this.gameEngine.inputSystem.onMouseClick(this.clickHandler);
    }
    
    submit() {
        console.log('=== Submit 被调用 ===');
        const nickname = this.inputBox.value.trim();
        console.log('昵称:', nickname);
        console.log('昵称长度:', nickname.length);
        
        // 验证昵称长度
        if (nickname.length < 1 || nickname.length > 20) {
            this.errorMessage = '昵称长度必须在1-20个字符之间';
            console.log('验证失败:', this.errorMessage);
            return;
        }
        
        console.log('验证通过，保存昵称...');
        // 保存昵称
        this.gameEngine.playerNickname = nickname;
        console.log('玩家昵称已保存:', this.gameEngine.playerNickname);
        
        // 先加载第一关，再进入游戏状态
        console.log('加载第一关...');
        const loadResult = this.gameEngine.levelManager.loadLevel(1);
        console.log('关卡加载结果:', loadResult);
        
        console.log('切换到游戏状态...');
        this.gameEngine.setState('levelPlaying');
        console.log('状态切换完成');
    }
    
    update(deltaTime) {
        // 昵称输入状态不需要更新逻辑
    }
    
    render(renderer) {
        renderer.clear();
        
        // 渲染背景
        renderer.ctx.fillStyle = '#667eea';
        renderer.ctx.fillRect(0, 0, CONFIG.CANVAS.WIDTH, CONFIG.CANVAS.HEIGHT);
        
        // 渲染标题
        renderer.renderText('盗食小鼠', CONFIG.CANVAS.WIDTH / 2, 150, {
            size: 60,
            bold: true,
            color: '#FFFFFF',
            align: 'center',
            stroke: true,
            strokeColor: '#000000',
            strokeWidth: 5
        });
        
        // 渲染提示
        renderer.renderText('请输入你的昵称', CONFIG.CANVAS.WIDTH / 2, 250, {
            size: 24,
            color: '#FFFFFF',
            align: 'center'
        });
        
        // 渲染输入框
        renderer.renderInputBox(this.inputBox);
        
        // 渲染错误消息
        if (this.errorMessage) {
            renderer.renderText(this.errorMessage, CONFIG.CANVAS.WIDTH / 2, this.inputBox.y + 70, {
                size: 18,
                color: '#FF0000',
                align: 'center'
            });
        }
        
        // 渲染提交按钮
        renderer.renderButton(this.submitButton);
    }
    
    cleanup() {
        // 清理事件监听器
        if (this.keyDownHandler) {
            this.gameEngine.inputSystem.offKeyDown(this.keyDownHandler);
        }
        if (this.clickHandler) {
            this.gameEngine.inputSystem.offMouseClick(this.clickHandler);
        }
        
        // 移除隐藏输入框
        if (this.hiddenInput) {
            if (this.inputHandler) {
                this.hiddenInput.removeEventListener('input', this.inputHandler);
            }
            if (this.hiddenInput.parentNode) {
                this.hiddenInput.parentNode.removeChild(this.hiddenInput);
            }
        }
    }
}
