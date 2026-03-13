// 输入系统

class InputSystem {
    constructor() {
        this.keys = {};
        this.mousePos = { x: 0, y: 0 };
        this.mouseDown = false;
        this.callbacks = {
            keyDown: [],
            keyUp: [],
            mouseClick: [],
            mouseMove: []
        };
        
        this.init();
    }
    
    init() {
        // 键盘事件
        window.addEventListener('keydown', (e) => {
            // 阻止空格键和其他游戏按键的默认行为（防止页面滚动/刷新）
            if (e.key === ' ' || e.key === 'Spacebar' || e.key === 'p' || e.key === 'P' || 
                (e.key >= '1' && e.key <= '4')) {
                e.preventDefault();
            }
            
            this.keys[e.key] = true;
            this.callbacks.keyDown.forEach(cb => cb(e.key));
        });
        
        window.addEventListener('keyup', (e) => {
            this.keys[e.key] = false;
            this.callbacks.keyUp.forEach(cb => cb(e.key));
        });
        
        // 鼠标事件
        const canvas = document.getElementById('gameCanvas');
        
        canvas.addEventListener('mousemove', (e) => {
            const rect = canvas.getBoundingClientRect();
            this.mousePos.x = e.clientX - rect.left;
            this.mousePos.y = e.clientY - rect.top;
            this.callbacks.mouseMove.forEach(cb => cb(this.mousePos.x, this.mousePos.y));
        });
        
        canvas.addEventListener('mousedown', (e) => {
            this.mouseDown = true;
        });
        
        canvas.addEventListener('mouseup', (e) => {
            this.mouseDown = false;
        });
        
        canvas.addEventListener('click', (e) => {
            const rect = canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            this.callbacks.mouseClick.forEach(cb => cb(x, y));
        });
    }
    
    // 注册回调
    onKeyDown(callback) {
        this.callbacks.keyDown.push(callback);
        return callback; // 返回回调以便后续移除
    }
    
    onKeyUp(callback) {
        this.callbacks.keyUp.push(callback);
        return callback;
    }
    
    onMouseClick(callback) {
        this.callbacks.mouseClick.push(callback);
        return callback;
    }
    
    onMouseMove(callback) {
        this.callbacks.mouseMove.push(callback);
        return callback;
    }
    
    // 移除回调
    removeKeyDownCallback(callback) {
        const index = this.callbacks.keyDown.indexOf(callback);
        if (index > -1) {
            this.callbacks.keyDown.splice(index, 1);
        }
    }
    
    removeKeyUpCallback(callback) {
        const index = this.callbacks.keyUp.indexOf(callback);
        if (index > -1) {
            this.callbacks.keyUp.splice(index, 1);
        }
    }
    
    removeMouseClickCallback(callback) {
        const index = this.callbacks.mouseClick.indexOf(callback);
        if (index > -1) {
            this.callbacks.mouseClick.splice(index, 1);
        }
    }
    
    removeMouseMoveCallback(callback) {
        const index = this.callbacks.mouseMove.indexOf(callback);
        if (index > -1) {
            this.callbacks.mouseMove.splice(index, 1);
        }
    }
    
    // 移除回调（旧方法，保持兼容性）
    offKeyDown(callback) {
        this.removeKeyDownCallback(callback);
    }
    
    offKeyUp(callback) {
        this.removeKeyUpCallback(callback);
    }
    
    offMouseClick(callback) {
        this.removeMouseClickCallback(callback);
    }
    
    offMouseMove(callback) {
        this.removeMouseMoveCallback(callback);
    }
    
    // 清除所有回调
    clearCallbacks() {
        this.callbacks.keyDown = [];
        this.callbacks.keyUp = [];
        this.callbacks.mouseClick = [];
        this.callbacks.mouseMove = [];
    }
    
    // 检查按键状态
    isKeyPressed(key) {
        return this.keys[key] === true;
    }
    
    // 获取鼠标位置
    getMousePos() {
        return this.mousePos;
    }
}
