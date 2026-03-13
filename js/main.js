// 游戏主入口

// 等待DOM加载完成
window.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('gameCanvas');
    
    if (!canvas) {
        console.error('Canvas element not found!');
        return;
    }
    
    // 创建游戏引擎
    const game = new GameEngine(canvas);
    
    // 启动游戏
    game.start();
    
    // 将游戏实例暴露到全局（用于调试）
    window.game = game;
    
    console.log('盗食小鼠游戏已启动！');
    console.log('操作说明：');
    console.log('- 空格键或点击鼠标：释放套索');
    console.log('- P键：暂停游戏');
    console.log('- 1-4键：使用道具');
});
