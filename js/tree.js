/**
 * ============================================================================
 * js/tree.js - Advanced Procedural Romantic Tree & Heart Canopy Engine
 * High-Canopy & Balanced Left Position Edition
 * ============================================================================
 */

'use strict';

// ============================================================================
// 1. VECTOR MATH & UTILITIES
// ============================================================================

class Vector2D {
    constructor(x = 0, y = 0) {
        this.x = x;
        this.y = y;
    }

    set(x, y) {
        this.x = x;
        this.y = y;
        return this;
    }

    clone() {
        return new Vector2D(this.x, this.y);
    }

    add(v) {
        this.x += v.x;
        this.y += v.y;
        return this;
    }

    sub(v) {
        this.x -= v.x;
        this.y -= v.y;
        return this;
    }

    mult(n) {
        this.x *= n;
        this.y *= n;
        return this;
    }

    div(n) {
        if (n !== 0) {
            this.x /= n;
            this.y /= n;
        }
        return this;
    }

    mag() {
        return Math.sqrt(this.x * this.x + this.y * this.y);
    }

    magSq() {
        return this.x * this.x + this.y * this.y;
    }

    heading() {
        return Math.atan2(this.y, this.x);
    }

    normalize() {
        const m = this.mag();
        if (m !== 0) this.div(m);
        return this;
    }

    dist(v) {
        const dx = this.x - v.x;
        const dy = this.y - v.y;
        return Math.sqrt(dx * dx + dy * dy);
    }

    lerp(v, amt) {
        this.x += (v.x - this.x) * amt;
        this.y += (v.y - this.y) * amt;
        return this;
    }

    static fromAngle(angle, length = 1) {
        return new Vector2D(Math.cos(angle) * length, Math.sin(angle) * length);
    }

    static random2D() {
        return Vector2D.fromAngle(Math.random() * Math.PI * 2);
    }
}

class MathHelpers {
    static clamp(value, min, max) {
        return Math.min(Math.max(value, min), max);
    }

    static mapRange(value, inMin, inMax, outMin, outMax) {
        return outMin + ((value - inMin) / (inMax - inMin)) * (outMax - outMin);
    }

    static easeOutCubic(x) {
        return 1 - Math.pow(1 - x, 3);
    }

    static easeInOutSine(x) {
        return -(Math.cos(Math.PI * x) - 1) / 2;
    }

    static easeOutExpo(x) {
        return x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
    }

    static easeOutBack(x) {
        const c1 = 1.70158;
        const c3 = c1 + 1;
        return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
    }

    static randomRange(min, max) {
        return min + Math.random() * (max - min);
    }

    static randomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
}

class Utils {
    static isMobile() {
        return typeof window !== 'undefined' && (
            window.innerWidth <= 768 ||
            /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
        );
    }

    static debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
}


// ============================================================================
// 2. RETINA CANVAS DISPLAY ENGINE
// ============================================================================

class RetinaCanvasEngine {
    constructor(canvasId, wrapperId) {
        this.canvas = document.getElementById(canvasId);
        this.wrapper = document.getElementById(wrapperId);
        if (!this.canvas) {
            throw new Error(`Canvas element with ID '${canvasId}' not found.`);
        }
        this.ctx = this.canvas.getContext('2d', { alpha: true });
        this.dpr = 1;
        
        this.cssWidth = 0;
        this.cssHeight = 0;
        this.width = 0;
        this.height = 0;

        this.resize();
    }

    resize() {
        if (!this.canvas) return;

        if (this.wrapper) {
            this.cssWidth = this.wrapper.clientWidth || window.innerWidth;
            this.cssHeight = this.wrapper.clientHeight || window.innerHeight;
        } else {
            this.cssWidth = window.innerWidth;
            this.cssHeight = window.innerHeight;
        }

        this.dpr = Math.min(window.devicePixelRatio || 1, 2.0);

        this.width = Math.floor(this.cssWidth * this.dpr);
        this.height = Math.floor(this.cssHeight * this.dpr);

        this.canvas.width = this.width;
        this.canvas.height = this.height;

        this.canvas.style.width = `${this.cssWidth}px`;
        this.canvas.style.height = `${this.cssHeight}px`;

        this.ctx.setTransform(1, 0, 0, 1, 0, 0);
        this.ctx.scale(this.dpr, this.dpr);
    }

    clear() {
        this.ctx.clearRect(0, 0, this.cssWidth, this.cssHeight);
    }
}


// ============================================================================
// 3. WIND SIMULATION SYSTEM
// ============================================================================

class WindSystem {
    constructor() {
        this.time = 0;
        this.baseIntensity = 0.012;
        this.gustIntensity = 0;
        this.gustTimer = 0;
    }

    update(dt) {
        this.time += dt * 1.2;
        this.gustTimer += dt * 0.4;
        this.gustIntensity = Math.sin(this.gustTimer) * Math.cos(this.gustTimer * 0.5) * 0.01;
    }

    getAngleOffset(position, nodeDepth, maxDepth) {
        const depthFactor = nodeDepth / maxDepth;
        const posXOffset = position ? position.x * 0.001 : 0;
        const wave1 = Math.sin(this.time + depthFactor * 1.5 + posXOffset);
        const wave2 = Math.cos(this.time * 1.7 - depthFactor * 0.8) * 0.5;
        
        return (wave1 + wave2 + this.gustIntensity) * this.baseIntensity * (1 + depthFactor * 1.2);
    }
}


// ============================================================================
// 4. RECURSIVE BRANCH ENGINE
// ============================================================================

class Branch {
    constructor(startVec, length, angle, depth, maxDepth, options = {}) {
        this.start = startVec.clone();
        this.length = length;
        this.angle = angle;
        this.depth = depth;
        this.maxDepth = maxDepth;
        this.options = options;

        this.currentLength = 0;
        this.growSpeed = (maxDepth - depth + 1) * (options.growthRate || 0.38);
        this.isFullyGrown = false;
        this.children = [];

        this.curveFactor = (Math.random() - 0.5) * 0.25;
        const baseThick = options.baseThickness || 16;
        this.thickness = Math.max(1.2, Math.pow((maxDepth - depth + 1) / maxDepth, 1.35) * baseThick);

        this.stiffness = 1 - (depth / maxDepth) * 0.65;
        
        this.end = new Vector2D(
            this.start.x + Math.cos(this.angle) * this.length,
            this.start.y + Math.sin(this.angle) * this.length
        );
        this.reusableEndVec = this.end.clone();
    }

    update(dt) {
        if (this.currentLength < this.length) {
            this.currentLength += this.growSpeed * (dt * 60);
            if (this.currentLength >= this.length) {
                this.currentLength = this.length;
                this.isFullyGrown = true;
                this.spawnChildren();
            }
        }

        for (let i = 0; i < this.children.length; i++) {
            this.children[i].update(dt);
        }
    }

    spawnChildren() {
        if (this.depth >= this.maxDepth) return;

        const numBranches = Math.random() < 0.2 ? 3 : 2;
        const baseSpread = 0.26 + Math.random() * 0.1;

        for (let i = 0; i < numBranches; i++) {
            let childAngle;
            if (numBranches === 2) {
                childAngle = this.angle + (i === 0 ? -baseSpread : baseSpread) + (Math.random() - 0.5) * 0.1;
            } else {
                childAngle = this.angle + (i - 1) * baseSpread + (Math.random() - 0.5) * 0.1;
            }

            const lengthReduction = MathHelpers.randomRange(0.68, 0.78);
            const childLength = this.length * lengthReduction;

            this.children.push(
                new Branch(this.end, childLength, childAngle, this.depth + 1, this.maxDepth, this.options)
            );
        }
    }

    draw(ctx, windSystem) {
        const windOffset = windSystem.getAngleOffset(this.start, this.depth, this.maxDepth);
        const dynamicAngle = this.angle + windOffset * (1 - this.stiffness);

        const currentEndX = this.start.x + Math.cos(dynamicAngle) * this.currentLength;
        const currentEndY = this.start.y + Math.sin(dynamicAngle) * this.currentLength;

        const midX = (this.start.x + currentEndX) / 2 + Math.sin(dynamicAngle + Math.PI / 2) * (this.length * this.curveFactor);
        const midY = (this.start.y + currentEndY) / 2 + Math.cos(dynamicAngle + Math.PI / 2) * (this.length * this.curveFactor);

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(this.start.x, this.start.y);
        ctx.quadraticCurveTo(midX, midY, currentEndX, currentEndY);

        const barkColors = this.options.barkColors || {
            trunkBase: '#2a1413',
            trunkMid: '#482522',
            branchTip: '#6a3a36'
        };

        const barkGradient = ctx.createLinearGradient(this.start.x, this.start.y, currentEndX, currentEndY);
        barkGradient.addColorStop(0, barkColors.trunkBase);
        barkGradient.addColorStop(0.6, barkColors.trunkMid);
        barkGradient.addColorStop(1, barkColors.branchTip);

        ctx.strokeStyle = barkGradient;
        ctx.lineWidth = this.thickness;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        ctx.stroke();
        ctx.restore();

        this.reusableEndVec.set(currentEndX, currentEndY);
        for (let i = 0; i < this.children.length; i++) {
            this.children[i].start = this.reusableEndVec;
            this.children[i].draw(ctx, windSystem);
        }
    }

    isBranchHierarchyGrown() {
        if (!this.isFullyGrown) return false;
        if (this.children.length === 0) return true;
        for (let i = 0; i < this.children.length; i++) {
            if (!this.children[i].isBranchHierarchyGrown()) return false;
        }
        return true;
    }
}


// ============================================================================
// 5. ULTRA DENSE HEART LEAF & CANOPY ENGINE
// ============================================================================

class HeartLeaf {
    constructor(startVec, targetVec, color, size, options = {}) {
        this.start = startVec.clone();
        this.current = startVec.clone();
        this.target = targetVec.clone();
        this.color = color;
        this.size = size;
        this.options = options;

        this.progress = 0;
        this.elapsed = 0;
        
        this.delay = options.delay || MathHelpers.randomRange(0, 2.2);
        this.speed = options.speed || MathHelpers.randomRange(0.012, 0.024);

        this.swayOffset = Math.random() * Math.PI * 2;
        this.swaySpeed = MathHelpers.randomRange(0.02, 0.04);
        this.swayRadius = MathHelpers.randomRange(1.5, 3.5);
        this.rotation = MathHelpers.randomRange(-Math.PI / 4, Math.PI / 4);
        this.arcCurve = MathHelpers.randomRange(-40, 40);

        this.isAttached = false;
        this.attachmentScale = 0;
    }

    update(dt) {
        if (this.delay > 0) {
            this.delay -= dt;
            return;
        }

        if (this.progress < 1) {
            this.elapsed += dt;
            this.progress += this.speed * (dt * 60);

            if (this.progress >= 1) {
                this.progress = 1;
                this.current.x = this.target.x;
                this.current.y = this.target.y;
                this.isAttached = true;
            } else {
                const ease = MathHelpers.easeOutCubic(this.progress);
                const arc = Math.sin(this.progress * Math.PI) * this.arcCurve;

                this.current.x = this.start.x + (this.target.x - this.start.x) * ease + arc;
                this.current.y = this.start.y + (this.target.y - this.start.y) * ease;
            }
        }

        if (this.isAttached && this.attachmentScale < 1) {
            this.attachmentScale = Math.min(1, this.attachmentScale + dt * 4.0);
        }
    }

    draw(ctx, time, windOffset) {
        if (this.delay > 0) return;

        let renderX = this.current.x;
        let renderY = this.current.y;

        if (this.isAttached) {
            const sway = Math.sin(time * this.swaySpeed + this.swayOffset) * this.swayRadius;
            renderX += Math.cos(windOffset) * sway;
            renderY += Math.sin(windOffset) * sway;
        }

        const scaleModifier = this.isAttached 
            ? MathHelpers.easeOutBack(this.attachmentScale) 
            : MathHelpers.clamp(this.progress * 1.2, 0, 1);

        const activeSize = this.size * scaleModifier;
        if (activeSize <= 0.1) return;

        ctx.save();
        ctx.translate(renderX, renderY);
        ctx.rotate(this.rotation + windOffset * 0.35);

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(
            -activeSize / 2, -activeSize / 2, 
            -activeSize, activeSize / 3, 
            0, activeSize
        );
        ctx.bezierCurveTo(
            activeSize, activeSize / 3, 
            activeSize / 2, -activeSize / 2, 
            0, 0
        );
        ctx.closePath();

        ctx.fillStyle = this.color;

        if (this.options.enableGlow) {
            ctx.shadowColor = this.color;
            ctx.shadowBlur = 4;
        }

        ctx.fill();
        ctx.restore();
    }
}

class HeartCanopyGenerator {
    static generateCanopyLayout(count, centerX, centerY, scale) {
        const layout = [];
        const colorPalette = [
            '#ff4d6d', '#ff758f', '#ffccd5', 
            '#ff8fa3', '#c9184a', '#ffb703', '#ffffff', '#e63946', '#d80032'
        ];

        for (let i = 0; i < count; i++) {
            const t = Math.PI * 2 * Math.random();
            const hx = 16 * Math.pow(Math.sin(t), 3);
            const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));

            const r = Math.sqrt(Math.random());
            
            const targetX = centerX + hx * scale * r + MathHelpers.randomRange(-3, 3);
            const targetY = centerY + hy * scale * r + MathHelpers.randomRange(-3, 3);

            const color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
            const size = MathHelpers.randomRange(10, 16);
            const enableGlow = Math.random() < 0.2;

            layout.push({
                target: new Vector2D(targetX, targetY),
                color,
                size,
                enableGlow
            });
        }

        return layout;
    }
}


// ============================================================================
// 6. FLOATING AMBIENT SPARKLES
// ============================================================================

class FloatingSparkle {
    constructor(boundsWidth, boundsHeight) {
        this.boundsWidth = boundsWidth;
        this.boundsHeight = boundsHeight;
        this.reset(true);
    }

    reset(randomY = false) {
        this.x = Math.random() * this.boundsWidth;
        this.y = randomY ? Math.random() * this.boundsHeight : this.boundsHeight + 10;
        this.size = MathHelpers.randomRange(1.5, 3.5);
        this.speedY = MathHelpers.randomRange(-0.2, -0.7);
        this.speedX = MathHelpers.randomRange(-0.3, 0.3);
        this.alpha = MathHelpers.randomRange(0.2, 0.8);
        this.pulseSpeed = MathHelpers.randomRange(0.02, 0.05);
        this.phase = Math.random() * Math.PI * 2;
    }

    update(dt) {
        this.x += this.speedX * (dt * 60);
        this.y += this.speedY * (dt * 60);
        this.phase += this.pulseSpeed;

        if (this.y < -10 || this.x < -10 || this.x > this.boundsWidth + 10) {
            this.reset(false);
        }
    }

    draw(ctx) {
        const currentAlpha = this.alpha * (0.6 + Math.sin(this.phase) * 0.4);
        ctx.save();
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 220, 230, ${currentAlpha.toFixed(2)})`;
        ctx.shadowColor = '#ffffff';
        ctx.shadowBlur = 4;
        ctx.fill();
        ctx.restore();
    }
}

class InteractiveSparkle {
    constructor(x, y, color = '#ffffff') {
        this.x = x;
        this.y = y;
        this.color = color;
        this.size = MathHelpers.randomRange(2, 5);
        
        const angle = Math.random() * Math.PI * 2;
        const speed = MathHelpers.randomRange(1, 4);
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed - 1;
        
        this.life = 1.0;
        this.decay = MathHelpers.randomRange(0.015, 0.035);
    }

    update(dt) {
        this.x += this.vx * (dt * 60);
        this.y += this.vy * (dt * 60);
        this.vy += 0.05 * (dt * 60);
        this.life -= this.decay * (dt * 60);
    }

    draw(ctx) {
        if (this.life <= 0) return;
        ctx.save();
        ctx.beginPath();
        ctx.arc(this.x, this.y, Math.max(0, this.size * this.life), 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = Math.max(0, this.life);
        ctx.shadowColor = this.color;
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.restore();
    }
}


// ============================================================================
// 7. CAMERA 2D SYSTEM
// ============================================================================

class Camera2D {
    constructor() {
        this.offset = new Vector2D(0, 0);
        this.targetOffset = new Vector2D(0, 0);
        this.zoom = 1;
        this.targetZoom = 1;
        this.ease = 0.05;
    }

    setPan(x, y) {
        this.targetOffset.set(x, y);
    }

    update() {
        this.offset.lerp(this.targetOffset, this.ease);
        this.zoom += (this.targetZoom - this.zoom) * this.ease;
    }

    apply(ctx) {
        ctx.translate(this.offset.x, this.offset.y);
        ctx.scale(this.zoom, this.zoom);
    }
}


// ============================================================================
// 8. PERFORMANCE MONITOR
// ============================================================================

class PerformanceMonitor {
    constructor() {
        this.fps = 60;
        this.frameCount = 0;
        this.lastTime = performance.now();
        this.lowPerformanceMode = false;
        this.history = [];
    }

    tick(currentTime) {
        this.frameCount++;
        const delta = currentTime - this.lastTime;

        if (delta >= 1000) {
            this.fps = (this.frameCount * 1000) / delta;
            this.history.push(this.fps);
            if (this.history.length > 5) this.history.shift();

            this.frameCount = 0;
            this.lastTime = currentTime;

            const avgFps = this.history.reduce((a, b) => a + b, 0) / this.history.length;
            
            if (avgFps < 42 && !this.lowPerformanceMode) {
                this.lowPerformanceMode = true;
                return true;
            }
        }
        return false;
    }
}


// ============================================================================
// 9. TREE CLASS (Balanced Left Position)
// ============================================================================

class Tree {
    constructor(retinaEngine) {
        this.retinaEngine = retinaEngine;
        this.ctx = retinaEngine.ctx;

        this.leaves = [];
        this.ambientSparkles = [];
        this.leavesGenerated = false;
        this.isFullyBloomed = false;
        this.bloomCallbackTriggered = false;

        this.onBloomComplete = null;

        this.init();
    }

    init() {
        this.destroy();

        const w = this.retinaEngine.cssWidth;
        const h = this.retinaEngine.cssHeight;
        const isMobile = Utils.isMobile();

        this.treeCenterX = w / 2;
        
        const trunkLength = Math.min(w, h) * (isMobile ? 0.20 : 0.22);
        const startVec = new Vector2D(this.treeCenterX, h * 0.94);

        const treeConfig = {
            growthRate: isMobile ? 0.45 : 0.38,
            baseThickness: isMobile ? 14 : 18,
            barkColors: {
                trunkBase: '#2a1413',
                trunkMid: '#482522',
                branchTip: '#6a3a36'
            }
        };

        this.trunk = new Branch(
            startVec,
            trunkLength,
            -Math.PI / 2,
            1,
            6,
            treeConfig
        );

        const sparkleCount = isMobile ? 25 : 50;
        for (let i = 0; i < sparkleCount; i++) {
            this.ambientSparkles.push(new FloatingSparkle(w, h));
        }
    }

    generateHeartCanopy() {
        const w = this.retinaEngine.cssWidth;
        const h = this.retinaEngine.cssHeight;
        const isMobile = Utils.isMobile();

        // ক্যানোপির পজিশন বামে শিফট করা হলো (46% Position)
        const targetCenterX = isMobile ? w / 2 : w * 0.46;
        const centerY = h * 0.34;
        const scale = Math.min(w, h) * (isMobile ? 0.024 : 0.030);

        const leafCount = isMobile ? 900 : 2000;
        const layoutData = HeartCanopyGenerator.generateCanopyLayout(leafCount, targetCenterX, centerY, scale);
        
        const launchOrigin = new Vector2D(this.treeCenterX, h * 0.50);

        for (let i = 0; i < layoutData.length; i++) {
            const data = layoutData[i];
            
            this.leaves.push(
                new HeartLeaf(
                    launchOrigin,
                    data.target,
                    data.color,
                    data.size,
                    {
                        enableGlow: data.enableGlow,
                        delay: MathHelpers.randomRange(0, 2.5),
                        speed: MathHelpers.randomRange(0.012, 0.025)
                    }
                )
            );
        }

        this.leavesGenerated = true;
    }

    drawGround() {
        const ctx = this.ctx;
        const w = this.retinaEngine.cssWidth;
        const h = this.retinaEngine.cssHeight;

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0, h * 0.94);
        ctx.quadraticCurveTo(w / 2, h * 0.92, w, h * 0.94);

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.lineWidth = 4;
        ctx.shadowColor = '#ffffff';
        ctx.shadowBlur = 10;
        ctx.stroke();
        ctx.restore();
    }

    updateAndDraw(dt, time, windSystem) {
        const w = this.retinaEngine.cssWidth;
        const isMobile = Utils.isMobile();

        // গাছকে বামে পারফেক্ট অ্যালাইনমেন্টে আনা হলো (46% alignment)
        if (this.trunk.isBranchHierarchyGrown() && !isMobile) {
            const targetX = w * 0.46; 
            if (this.trunk.start.x < targetX || Math.abs(this.trunk.start.x - targetX) > 1) {
                const shiftSpeed = (targetX - this.trunk.start.x) * 0.025; 
                this.trunk.start.x += shiftSpeed;
                this.treeCenterX = this.trunk.start.x;
            }
        }

        for (let i = 0; i < this.ambientSparkles.length; i++) {
            const sparkle = this.ambientSparkles[i];
            sparkle.update(dt);
            sparkle.draw(this.ctx);
        }

        this.drawGround();

        this.trunk.update(dt);
        this.trunk.draw(this.ctx, windSystem);

        if (!this.leavesGenerated && this.trunk.isBranchHierarchyGrown()) {
            this.generateHeartCanopy();
        }

        if (this.leavesGenerated) {
            let attachedCount = 0;
            const totalLeaves = this.leaves.length;
            const windOffset = windSystem.getAngleOffset(new Vector2D(this.treeCenterX, 0), 6, 6);

            for (let i = 0; i < totalLeaves; i++) {
                const leaf = this.leaves[i];
                leaf.update(dt);
                leaf.draw(this.ctx, time, windOffset);

                if (leaf.isAttached) attachedCount++;
            }

            if (attachedCount === totalLeaves && !this.isFullyBloomed) {
                this.isFullyBloomed = true;

                if (this.onBloomComplete && !this.bloomCallbackTriggered) {
                    this.bloomCallbackTriggered = true;
                    this.onBloomComplete();
                }
            }
        }
    }

    destroy() {
        this.leaves.length = 0;
        this.ambientSparkles.length = 0;
        this.leavesGenerated = false;
        this.isFullyBloomed = false;
        this.bloomCallbackTriggered = false;
    }
}


// ============================================================================
// 10. UNIFIED ENGINE CONTROLLER
// ============================================================================

class TreeEngineAPI {
    constructor(canvasId = 'tree-canvas', wrapperId = 'tree-canvas-wrapper') {
        this.retinaEngine = new RetinaCanvasEngine(canvasId, wrapperId);
        this.windSystem = new WindSystem();
        this.camera = new Camera2D();
        this.perfMonitor = new PerformanceMonitor();
        this.tree = new Tree(this.retinaEngine);

        this.interactiveSparkles = [];
        this.mousePos = new Vector2D(-1000, -1000);
        this.isHovered = false;

        this.lastTime = performance.now();
        this.isRunning = false;
        this.isPaused = false;
        this.rafId = null;

        this.debouncedResize = Utils.debounce(() => this.handleResize(), 150);
        this.handleMouseMove = this.handleMouseMove.bind(this);
        this.handleTouchMove = this.handleTouchMove.bind(this);
        this.handleVisibilityChange = this.handleVisibilityChange.bind(this);

        this.initEventListeners();
        this.start();
    }

    initEventListeners() {
        window.addEventListener('resize', this.debouncedResize);
        document.addEventListener('visibilitychange', this.handleVisibilityChange);

        const canvas = this.retinaEngine.canvas;
        if (canvas) {
            canvas.addEventListener('mousemove', this.handleMouseMove);
            canvas.addEventListener('mouseleave', () => {
                this.isHovered = false;
                this.camera.setPan(0, 0);
            });

            canvas.addEventListener('touchmove', this.handleTouchMove, { passive: true });
            canvas.addEventListener('touchstart', (e) => {
                if (e.touches.length > 0) {
                    this.spawnSparkleCluster(e.touches[0].clientX, e.touches[0].clientY, 6);
                }
            }, { passive: true });
        }
    }

    handleMouseMove(e) {
        const rect = this.retinaEngine.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        this.mousePos.set(x, y);
        this.isHovered = true;

        const centerX = this.retinaEngine.cssWidth / 2;
        const centerY = this.retinaEngine.cssHeight / 2;
        const panX = (x - centerX) * 0.02;
        const panY = (y - centerY) * 0.01;

        this.camera.setPan(panX, panY);

        if (Math.random() < 0.6) {
            const sparkleColor = ['#ffffff', '#ffccd5', '#ff4d6d', '#ffb703'][Math.floor(Math.random() * 4)];
            this.interactiveSparkles.push(new InteractiveSparkle(x, y, sparkleColor));
        }
    }

    handleTouchMove(e) {
        if (e.touches.length > 0) {
            const rect = this.retinaEngine.canvas.getBoundingClientRect();
            const x = e.touches[0].clientX - rect.left;
            const y = e.touches[0].clientY - rect.top;

            if (Math.random() < 0.5) {
                this.interactiveSparkles.push(new InteractiveSparkle(x, y, '#ffccd5'));
            }
        }
    }

    spawnSparkleCluster(x, y, count = 5) {
        for (let i = 0; i < count; i++) {
            this.interactiveSparkles.push(new InteractiveSparkle(x, y, '#ff758f'));
        }
    }

    handleVisibilityChange() {
        if (document.hidden) {
            this.pause();
        } else {
            this.resume();
        }
    }

    handleResize() {
        this.retinaEngine.resize();
        if (this.tree) {
            this.tree.init();
        }
    }

    loop(currentTime) {
        if (!this.isRunning || this.isPaused) return;

        const dt = Math.min((currentTime - this.lastTime) / 1000, 0.033);
        this.lastTime = currentTime;

        if (this.perfMonitor.tick(currentTime)) {
            if (this.tree && this.tree.ambientSparkles) {
                this.tree.ambientSparkles.length = Math.floor(this.tree.ambientSparkles.length * 0.5);
            }
        }

        this.windSystem.update(dt);
        this.camera.update();

        this.retinaEngine.clear();

        const ctx = this.retinaEngine.ctx;
        ctx.save();
        this.camera.apply(ctx);

        const timeInSeconds = currentTime * 0.001;
        this.tree.updateAndDraw(dt, timeInSeconds, this.windSystem);

        for (let i = this.interactiveSparkles.length - 1; i >= 0; i--) {
            const sparkle = this.interactiveSparkles[i];
            sparkle.update(dt);
            sparkle.draw(ctx);

            if (sparkle.life <= 0) {
                this.interactiveSparkles.splice(i, 1);
            }
        }

        ctx.restore();

        this.rafId = requestAnimationFrame((timestamp) => this.loop(timestamp));
    }

    start() {
        if (this.isRunning) return;
        this.isRunning = true;
        this.isPaused = false;
        this.lastTime = performance.now();
        this.rafId = requestAnimationFrame((timestamp) => this.loop(timestamp));
    }

    pause() {
        this.isPaused = true;
        if (this.rafId) {
            cancelAnimationFrame(this.rafId);
            this.rafId = null;
        }
    }

    resume() {
        if (!this.isPaused) return;
        this.isPaused = false;
        this.lastTime = performance.now();
        this.rafId = requestAnimationFrame((timestamp) => this.loop(timestamp));
    }

    restart() {
        if (this.tree) {
            this.tree.init();
        }
    }

    onBloomComplete(callback) {
        if (this.tree) {
            this.tree.onBloomComplete = callback;
        }
    }

    destroy() {
        this.pause();
        this.isRunning = false;

        window.removeEventListener('resize', this.debouncedResize);
        document.removeEventListener('visibilitychange', this.handleVisibilityChange);

        if (this.tree) {
            this.tree.destroy();
            this.tree = null;
        }

        this.interactiveSparkles.length = 0;
    }
}


// ============================================================================
// 11. GLOBAL INITIALIZATION
// ============================================================================

if (typeof window !== 'undefined') {
    window.TreeEngine = {
        API: TreeEngineAPI,
        Tree: Tree,
        Branch: Branch,
        HeartLeaf: HeartLeaf,
        WindSystem: WindSystem,
        RetinaCanvasEngine: RetinaCanvasEngine,
        Vector2D: Vector2D,
        MathHelpers: MathHelpers,
        Utils: Utils
    };

    document.addEventListener('DOMContentLoaded', () => {
        window.treeEngine = new TreeEngineAPI('tree-canvas', 'tree-canvas-wrapper');
    });
}