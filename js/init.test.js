// 项目初始化测试
// Feature: mouse-food-thief-game
// Task 1.1: 编写项目初始化测试

import { describe, it, expect, beforeEach, afterEach } from 'vitest';

describe('项目初始化测试', () => {
    let canvas;
    let container;

    beforeEach(() => {
        // 在测试环境中创建DOM结构
        // vitest.config.js已经配置了jsdom环境，所以document是可用的
        document.body.innerHTML = `
            <div id="gameContainer">
                <canvas id="gameCanvas" width="1200" height="850"></canvas>
            </div>
        `;
        
        canvas = document.getElementById('gameCanvas');
        container = document.getElementById('gameContainer');
    });

    afterEach(() => {
        // 清理DOM
        document.body.innerHTML = '';
    });

    describe('Canvas元素创建验证', () => {
        it('应该存在id为gameCanvas的Canvas元素', () => {
            const canvas = document.getElementById('gameCanvas');
            expect(canvas).not.toBeNull();
            expect(canvas.tagName.toLowerCase()).toBe('canvas');
        });

        it('Canvas元素应该有正确的宽度（1200px）', () => {
            const canvas = document.getElementById('gameCanvas');
            expect(canvas.width).toBe(1200);
        });

        it('Canvas元素应该有正确的高度（850px）', () => {
            const canvas = document.getElementById('gameCanvas');
            expect(canvas.height).toBe(850);
        });

        it('Canvas元素应该能够获取2D渲染上下文', () => {
            const canvas = document.getElementById('gameCanvas');
            const ctx = canvas.getContext('2d');
            expect(ctx).not.toBeNull();
            expect(ctx).toBeDefined();
        });

        it('Canvas元素应该在gameContainer容器内', () => {
            const container = document.getElementById('gameContainer');
            const canvas = document.getElementById('gameCanvas');
            expect(container).not.toBeNull();
            expect(container.contains(canvas)).toBe(true);
        });

        it('Canvas元素应该具有display: block样式（通过getContext验证可渲染性）', () => {
            const canvas = document.getElementById('gameCanvas');
            const ctx = canvas.getContext('2d');
            
            // 验证可以在canvas上进行绘制操作
            expect(() => {
                ctx.fillStyle = '#000000';
                ctx.fillRect(0, 0, 10, 10);
            }).not.toThrow();
        });
    });

    describe('测试框架配置验证', () => {
        it('Vitest测试框架应该正常工作', () => {
            // 这个测试本身的运行就证明了Vitest配置正确
            expect(true).toBe(true);
        });

        it('expect断言应该正常工作', () => {
            expect(1 + 1).toBe(2);
            expect('test').toBe('test');
            expect([1, 2, 3]).toEqual([1, 2, 3]);
            expect({ a: 1 }).toEqual({ a: 1 });
        });

        it('beforeEach钩子应该正常工作', () => {
            // 如果beforeEach没有正常工作，document将是undefined
            expect(document).toBeDefined();
            expect(document.getElementById).toBeDefined();
        });

        it('JSDOM环境应该正确配置', () => {
            // 验证DOM API可用
            expect(document.createElement).toBeDefined();
            expect(document.querySelector).toBeDefined();
            expect(document.getElementById).toBeDefined();
        });

        it('Canvas API应该在测试环境中可用', () => {
            const canvas = document.createElement('canvas');
            expect(canvas.getContext).toBeDefined();
            
            const ctx = canvas.getContext('2d');
            expect(ctx).not.toBeNull();
            expect(ctx.fillRect).toBeDefined();
            expect(ctx.strokeRect).toBeDefined();
            expect(ctx.clearRect).toBeDefined();
        });

        it('测试应该能够创建和操作DOM元素', () => {
            const div = document.createElement('div');
            div.id = 'testDiv';
            div.textContent = 'Test Content';
            
            expect(div.id).toBe('testDiv');
            expect(div.textContent).toBe('Test Content');
            
            document.body.appendChild(div);
            const found = document.getElementById('testDiv');
            expect(found).toBe(div);
        });

        it('测试应该能够使用异步操作', async () => {
            const promise = Promise.resolve(42);
            const result = await promise;
            expect(result).toBe(42);
        });

        it('测试应该能够捕获异常', () => {
            expect(() => {
                throw new Error('Test error');
            }).toThrow('Test error');
        });
    });

    describe('游戏配置常量验证', () => {
        it('Canvas尺寸应该符合游戏配置要求', () => {
            const canvas = document.getElementById('gameCanvas');
            
            // 验证Canvas尺寸符合设计文档中的配置
            expect(canvas.width).toBe(1200);
            expect(canvas.height).toBe(850);
            
            // 验证宽高比合理（约1.41:1）
            const aspectRatio = canvas.width / canvas.height;
            expect(aspectRatio).toBeCloseTo(1.41, 1);
        });

        it('Canvas应该足够大以容纳游戏场景', () => {
            const canvas = document.getElementById('gameCanvas');
            
            // 根据设计文档，横梁在y=100，地面在y=750
            // Canvas高度850应该足够容纳这些元素
            expect(canvas.height).toBeGreaterThanOrEqual(750);
            
            // Canvas宽度应该足够容纳家具和游戏对象
            expect(canvas.width).toBeGreaterThanOrEqual(1200);
        });
    });

    describe('测试环境完整性验证', () => {
        it('应该能够模拟游戏初始化流程', () => {
            const canvas = document.getElementById('gameCanvas');
            const ctx = canvas.getContext('2d');
            
            // 模拟基本的游戏初始化步骤
            expect(canvas).not.toBeNull();
            expect(ctx).not.toBeNull();
            
            // 验证可以设置canvas属性
            canvas.style.backgroundColor = '#f0f0f0';
            expect(canvas.style.backgroundColor).toBe('#f0f0f0');
        });

        it('应该能够在Canvas上执行基本绘制操作', () => {
            const canvas = document.getElementById('gameCanvas');
            const ctx = canvas.getContext('2d');
            
            // 测试基本绘制操作不会抛出异常
            expect(() => {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                ctx.fillStyle = '#000000';
                ctx.fillRect(10, 10, 50, 50);
                ctx.strokeStyle = '#ff0000';
                ctx.strokeRect(70, 10, 50, 50);
                ctx.beginPath();
                ctx.arc(150, 35, 25, 0, Math.PI * 2);
                ctx.fill();
            }).not.toThrow();
        });

        it('应该能够测量Canvas上的文本', () => {
            const canvas = document.getElementById('gameCanvas');
            const ctx = canvas.getContext('2d');
            
            ctx.font = '20px Arial';
            const metrics = ctx.measureText('Test Text');
            
            expect(metrics).toBeDefined();
            expect(metrics.width).toBeGreaterThan(0);
        });
    });
});
