(function() {
    // 添加弹窗显示函数
    function showPopup(message, type = 'info') {
        const popup = document.createElement('div');
        popup.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'error' ? '#f44336' : type === 'success' ? '#4caf50' : '#2196f3'};
            color: white;
            padding: 16px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 10000;
            max-width: 400px;
            word-wrap: break-word;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            font-size: 14px;
            animation: slideIn 0.3s ease-out;
        `;

        // 添加动画样式
        if (!document.querySelector('#popup-styles')) {
            const style = document.createElement('style');
            style.id = 'popup-styles';
            style.textContent = `
                @keyframes slideIn {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes slideOut {
                    from { transform: translateX(0); opacity: 1; }
                    to { transform: translateX(100%); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }

        popup.textContent = message;
        document.body.appendChild(popup);

        // 3秒后自动消失
        setTimeout(() => {
            popup.style.animation = 'slideOut 0.3s ease-in';
            setTimeout(() => {
                if (popup.parentNode) {
                    popup.parentNode.removeChild(popup);
                }
            }, 300);
        }, 3000);
    }

    showPopup('📚 Scenario 4 Onboarding Guide System loaded');

    // Check if the guide has already been completed
    const GUIDE_STORAGE_KEY = 'scenario4_guide_completed';

    // === New: Actual training start function ===
    function startRealHybridTraining() {
        showPopup("🚀 Onboarding completed, starting actual training");
        console.log("🚀 Onboarding completed, starting actual training");
        const container = document.getElementById('scenario4-content');
        const analysisArea = document.getElementById('scenario4-analysis-area');

        if (!container || !analysisArea) {
            showPopup("❌ Cannot find container", 'error');
            console.error("❌ Cannot find container");
            return;
        }

        // Display analysis area
        analysisArea.style.display = 'block';

        // Reset state
        if (window.currentRound !== undefined) {
            window.currentRound = 0;
        }
        analysisArea.innerHTML = '<div style="text-align:center; padding:20px; color:#666;">Preparing training environment...</div>';

        // Start training loop
        if (window.runTrainingRounds) {
            window.runTrainingRounds(analysisArea);
        } else {
            showPopup("❌ Training function not found", 'error');
            console.error("❌ Training function not found");
        }
    }

    // CSS style injection
    function injectStyles() {
        if (document.getElementById('scenario4-onboarding-styles')) return;

        const style = document.createElement('style');
        style.id = 'scenario4-onboarding-styles';
        style.textContent = `
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }

            @keyframes slideInUp {
                from {
                    opacity: 0;
                    transform: translate(-50%, 20px);
                }
                to {
                    opacity: 1;
                    transform: translate(-50%, -50%);
                }
            }

            @keyframes bounce {
                0%, 100% { transform: translateY(0); }
                50% { transform: translateY(-10px); }
            }

            @keyframes pulse {
                0%, 100% {
                    box-shadow: 0 0 0 0 rgba(102, 126, 234, 0.7);
                }
                50% {
                    box-shadow: 0 0 0 15px rgba(102, 126, 234, 0);
                }
            }

            @keyframes glow {
                0%, 100% {
                    box-shadow: 0 0 10px rgba(102, 126, 234, 0.5);
                }
                50% {
                    box-shadow: 0 0 20px rgba(102, 126, 234, 0.8);
                }
            }

            @keyframes ping {
                75%, 100% {
                    transform: scale(2);
                    opacity: 0;
                }
            }

            @keyframes shake {
                0%, 100% { transform: translateX(0); }
                25% { transform: translateX(-5px); }
                75% { transform: translateX(5px); }
            }

            @keyframes slideInFromRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }

            .s4-guide-overlay {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0, 0, 0, 0.85);
                z-index: 9999;
                animation: fadeIn 0.3s;
            }

            .s4-guide-modal {
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: white;
                padding: 24px;
                border-radius: 16px;
                max-width: 90%;
                width: 400px;
                box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
                animation: slideInUp 0.4s;
                z-index: 10000;
            }

            .s4-guide-spotlight {
                position: absolute;
                border: 3px solid #667eea;
                border-radius: 12px;
                pointer-events: none;
                animation: pulse 2s infinite;
                z-index: 10001;
            }

            .s4-guide-arrow {
                font-size: 48px;
                animation: bounce 1s infinite;
                text-align: center;
                margin-bottom: 16px;
            }

            .s4-guide-bubble {
                position: absolute;
                background: white;
                padding: 12px 16px;
                border-radius: 12px;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
                font-size: 14px;
                color: #333;
                max-width: 250px;
                z-index: 10002;
                animation: slideInFromRight 0.5s;
            }

            .s4-guide-bubble::before {
                content: '';
                position: absolute;
                left: -8px;
                top: 50%;
                transform: translateY(-50%);
                width: 0;
                height: 0;
                border-top: 8px solid transparent;
                border-bottom: 8px solid transparent;
                border-right: 8px solid white;
            }

            .s4-hint-dot {
                position: absolute;
                width: 12px;
                height: 12px;
                background: #FF4444;
                border-radius: 50%;
                top: -6px;
                right: -6px;
                z-index: 10;
            }

            .s4-hint-dot::before {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: #FF4444;
                border-radius: 50%;
                animation: ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;
            }

            .s4-guide-btn {
                padding: 12px 24px;
                border: none;
                border-radius: 8px;
                font-size: 14px;
                cursor: pointer;
                transition: all 0.3s;
            }

            .s4-guide-btn-primary {
                background: linear-gradient(135deg, #667eea, #764ba2);
                color: white;
            }

            .s4-guide-btn-primary:hover {
                transform: translateY(-2px);
                box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
            }

            .s4-guide-btn-secondary {
                background: #e0e0e0;
                color: #666;
            }

            .s4-guide-btn-skip {
                background: transparent;
                color: #999;
                text-decoration: underline;
            }

            .s4-guide-progress {
                display: flex;
                justify-content: center;
                gap: 8px;
                margin: 16px 0;
            }

            .s4-guide-progress-dot {
                width: 8px;
                height: 8px;
                border-radius: 50%;
                background: #ddd;
                transition: all 0.3s;
            }

            .s4-guide-progress-dot.active {
                background: #667eea;
                width: 24px;
                border-radius: 4px;
            }

            .s4-ai-animation {
                width: 100%;
                height: 180px;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                border-radius: 12px;
                display: flex;
                align-items: center;
                justify-content: center;
                position: relative;
                overflow: hidden;
                margin: 16px 0;
            }

            .s4-ai-animation::before {
                content: '';
                position: absolute;
                width: 200%;
                height: 200%;
                background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
                animation: rotate 10s linear infinite;
            }

            @keyframes rotate {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
            }

            .s4-ai-icon {
                font-size: 64px;
                z-index: 1;
                animation: pulse 2s ease-in-out infinite;
            }

            .s4-feature-card {
                background: #f8f9fa;
                padding: 16px;
                border-radius: 8px;
                margin-bottom: 12px;
                border-left: 4px solid #667eea;
                animation: slideInFromRight 0.5s;
            }

            .s4-feature-card:nth-child(2) {
                animation-delay: 0.1s;
            }

            .s4-feature-card:nth-child(3) {
                animation-delay: 0.2s;
            }

            .s4-step-number {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                width: 28px;
                height: 28px;
                background: linear-gradient(135deg, #667eea, #764ba2);
                color: white;
                border-radius: 50%;
                font-weight: bold;
                margin-right: 8px;
            }
        `;
        document.head.appendChild(style);
    }

    // Guide steps configuration - for Scenario 4's AI hybrid analysis
    const guideSteps = [
        {
            type: 'video',
            title: '🤖 AI + Rule Hybrid Analysis',
            content: 'This is an advanced URL security detection training that combines artificial intelligence and rule engine!',
            video: '🤖',
            duration: 5000
        },
        {
            type: 'feature',
            title: '🔍 Dual Engine Detection',
            content: 'The system analyzes URL security using two methods simultaneously',
            features: [
                {
                    icon: '🤖',
                    title: 'AI Machine Learning',
                    desc: 'Deep learning model identifies phishing patterns',
                    color: '#e3f2fd'
                },
                {
                    icon: '📋',
                    title: 'Rule Engine',
                    desc: 'Expert experience rules for precise detection',
                    color: '#e8f5e8'
                },
                {
                    icon: '⚡',
                    title: 'Hybrid Decision',
                    desc: 'Intelligent weight fusion of two results',
                    color: '#fff3cd'
                }
            ]
        },
        {
            type: 'process',
            title: '📊 Analysis Process',
            content: 'Understand how the system analyzes URLs',
            steps: [
                'Input URL → System starts analysis',
                'AI model evaluates risk score',
                'Rule engine detects features',
                'Hybrid calculation of final score',
                'Give security suggestions'
            ]
        },
        {
            type: 'interaction',
            title: '🎯 Your Task',
            content: 'In each round, you need to:',
            tasks: [
                'View 4 URL options',
                'Click to view detailed analysis',
                'Judge based on AI + rule results',
                'Select safe URL to continue access'
            ]
        },
        {
            type: 'tips',
            title: '💡 Analysis Tips',
            content: 'Pay attention to these key indicators',
            tips: [
                '🟢 Comprehensive security score < 30% = Low risk',
                '🟡 Comprehensive security score 30-70% = Medium risk',
                '🔴 Comprehensive security score > 70% = High risk',
                '⚠️ HTTP protocol = Additional risk',
                '✅ HTTPS protocol = Basic security'
            ]
        }
    ];

    // Main guide class
    class Scenario4OnboardingGuide {
        constructor() {
            this.currentStep = 0;
            this.overlay = null;
            this.isActive = false;
        }

        // Check if guide needs to be shown
        shouldShowGuide(force = false) {
            // Add session-level lock: Check/show only once per session
            const sessionKey = 'scenario4_guide_checked_this_session';
            if (sessionStorage.getItem(sessionKey) === 'true' && !force) {
                showPopup('🔒 Guide check skipped: Already checked in this session');
                console.log('🔒 Guide check skipped: Already checked in this session');
                return false; // Skip subsequent checks within the same session
            }
            sessionStorage.setItem(sessionKey, 'true'); // Mark as checked

            const completed = localStorage.getItem('scenario4_guide_completed');
            const timestamp = localStorage.getItem('scenario4_guide_timestamp');
            const daysSince = timestamp ? (Date.now() - parseInt(timestamp)) / (1000 * 60 * 60 * 24) : Infinity;
            const show = !completed || force || daysSince > 30; // 30 day reset

            showPopup(`🔍 Guide check: completed=${completed}, daysSince=${Math.floor(daysSince)}, showGuide=${show}`);
            console.log('🔍 Guide check: completed=', completed, 'daysSince=', Math.floor(daysSince), 'showGuide=', show);
            if (show && !completed) localStorage.setItem('scenario4_guide_timestamp', Date.now().toString());
            return show;
        }

        // Mark guide as completed
        markGuideCompleted() {
            try {
                localStorage.setItem(GUIDE_STORAGE_KEY, 'true');
                showPopup('✅ Guide marked as completed');
            } catch (e) {
                showPopup('❌ Cannot save guide completion status', 'error');
                console.warn('Cannot save guide completion status');
            }
        }

        // Start guide
        start() {
            if (this.isActive) return;

            showPopup('🎯 Starting scenario 4 onboarding guide');
            console.log('🎯 Starting scenario 4 onboarding guide');
            injectStyles();
            this.isActive = true;
            this.currentStep = 0;
            this.showStep(0);
        }

        // Show current step
        showStep(index) {
            if (index >= guideSteps.length) {
                this.complete();
                return;
            }

            const step = guideSteps[index];
            this.currentStep = index;

            // Clear previous overlay
            if (this.overlay) {
                this.overlay.remove();
            }

            // Create overlay
            this.overlay = document.createElement('div');
            this.overlay.className = 's4-guide-overlay';

            if (step.type === 'video') {
                this.showVideoStep(step);
            } else if (step.type === 'feature') {
                this.showFeatureStep(step);
            } else if (step.type === 'process') {
                this.showProcessStep(step);
            } else if (step.type === 'interaction') {
                this.showInteractionStep(step);
            } else if (step.type === 'tips') {
                this.showTipsStep(step);
            }

            document.body.appendChild(this.overlay);
        }

        // Video guide step
        showVideoStep(step) {
            const modal = document.createElement('div');
            modal.className = 's4-guide-modal';
            modal.innerHTML = `
                <h3 style="margin: 0 0 16px 0; color: #333;">${step.title}</h3>
                <div class="s4-ai-animation">
                    <div class="s4-ai-icon">${step.video}</div>
                </div>
                <p style="color: #666; font-size: 14px; line-height: 1.6; margin: 16px 0;">
                    ${step.content}
                </p>
                ${this.renderProgress()}
                <div style="display: flex; gap: 12px; margin-top: 16px;">
                    <button class="s4-guide-btn s4-guide-btn-skip" onclick="window.scenario4Guide.skip()">
                        Skip Guide
                    </button>
                    <button class="s4-guide-btn s4-guide-btn-primary" onclick="window.scenario4Guide.next()" style="flex: 1;">
                        Next Step →
                    </button>
                </div>
            `;
            this.overlay.appendChild(modal);
        }

        // Feature introduction step
        showFeatureStep(step) {
            const modal = document.createElement('div');
            modal.className = 's4-guide-modal';
            modal.innerHTML = `
                <h3 style="margin: 0 0 12px 0; color: #333;">${step.title}</h3>
                <p style="color: #666; font-size: 14px; margin: 0 0 16px 0;">
                    ${step.content}
                </p>
                ${step.features.map((feature, index) => `
                    <div class="s4-feature-card" style="background: ${feature.color}; animation-delay: ${index * 0.1}s;">
                        <div style="display: flex; align-items: center; gap: 12px;">
                            <div style="font-size: 32px;">${feature.icon}</div>
                            <div style="flex: 1;">
                                <div style="font-weight: 600; color: #333; margin-bottom: 4px;">${feature.title}</div>
                                <div style="font-size: 12px; color: #666;">${feature.desc}</div>
                            </div>
                        </div>
                    </div>
                `).join('')}
                ${this.renderProgress()}
                <div style="display: flex; justify-content: space-between; gap: 12px; margin-top: 16px;">
                    <button class="s4-guide-btn s4-guide-btn-secondary" onclick="window.scenario4Guide.prev()">
                        ← Previous Step
                    </button>
                    <button class="s4-guide-btn s4-guide-btn-skip" onclick="window.scenario4Guide.skip()">
                        Skip
                    </button>
                    <button class="s4-guide-btn s4-guide-btn-primary" onclick="window.scenario4Guide.next()">
                        Next Step →
                    </button>
                </div>
            `;
            this.overlay.appendChild(modal);
        }

        // Process step
        showProcessStep(step) {
            const modal = document.createElement('div');
            modal.className = 's4-guide-modal';
            modal.innerHTML = `
                <h3 style="margin: 0 0 12px 0; color: #333;">${step.title}</h3>
                <p style="color: #666; font-size: 14px; margin: 0 0 16px 0;">
                    ${step.content}
                </p>
                <div style="display: flex; flex-direction: column; gap: 8px;">
                    ${step.steps.map((stepText, index) => `
                        <div class="s4-feature-card" style="animation-delay: ${index * 0.1}s;">
                            <div style="display: flex; align-items: center;">
                                <span class="s4-step-number">${index + 1}</span>
                                <span style="color: #333; font-size: 13px;">${stepText}</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
                ${this.renderProgress()}
                <div style="display: flex; justify-content: space-between; gap: 12px; margin-top: 16px;">
                    <button class="s4-guide-btn s4-guide-btn-secondary" onclick="window.scenario4Guide.prev()">
                        ← Previous Step
                    </button>
                    <button class="s4-guide-btn s4-guide-btn-skip" onclick="window.scenario4Guide.skip()">
                        Skip
                    </button>
                    <button class="s4-guide-btn s4-guide-btn-primary" onclick="window.scenario4Guide.next()">
                        Next Step →
                    </button>
                </div>
            `;
            this.overlay.appendChild(modal);
        }

        // Interaction explanation step
        showInteractionStep(step) {
            const modal = document.createElement('div');
            modal.className = 's4-guide-modal';
            modal.innerHTML = `
                <h3 style="margin: 0 0 12px 0; color: #333;">${step.title}</h3>
                <p style="color: #666; font-size: 14px; margin: 0 0 16px 0;">
                    ${step.content}
                </p>
                <div style="display: flex; flex-direction: column; gap: 8px;">
                    ${step.tasks.map((task, index) => `
                        <div class="s4-feature-card" style="animation-delay: ${index * 0.1}s;">
                            <div style="display: flex; align-items: center;">
                                <span class="s4-step-number">${index + 1}</span>
                                <span style="color: #333; font-size: 13px;">${task}</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
                ${this.renderProgress()}
                <div style="display: flex; justify-content: space-between; gap: 12px; margin-top: 16px;">
                    <button class="s4-guide-btn s4-guide-btn-secondary" onclick="window.scenario4Guide.prev()">
                        ← Previous Step
                    </button>
                    <button class="s4-guide-btn s4-guide-btn-skip" onclick="window.scenario4Guide.skip()">
                        Skip
                    </button>
                    <button class="s4-guide-btn s4-guide-btn-primary" onclick="window.scenario4Guide.next()">
                        Next Step →
                    </button>
                </div>
            `;
            this.overlay.appendChild(modal);
        }

        // Tips prompt step
        showTipsStep(step) {
            const modal = document.createElement('div');
            modal.className = 's4-guide-modal';
            modal.innerHTML = `
                <h3 style="margin: 0 0 12px 0; color: #333;">${step.title}</h3>
                <p style="color: #666; font-size: 14px; margin: 0 0 16px 0;">
                    ${step.content}
                </p>
                <div style="background: #f8f9fa; padding: 16px; border-radius: 8px; margin-bottom: 16px;">
                    ${step.tips.map((tip, index) => `
                        <div style="margin: 8px 0; font-size: 13px; color: #333; animation: slideInFromRight ${0.3 + index * 0.1}s;">
                            ${tip}
                        </div>
                    `).join('')}
                </div>
                ${this.renderProgress()}
                <div style="display: flex; justify-content: space-between; gap: 12px; margin-top: 16px;">
                    <button class="s4-guide-btn s4-guide-btn-secondary" onclick="window.scenario4Guide.prev()">
                        ← Previous Step
                    </button>
                    <button class="s4-guide-btn s4-guide-btn-primary" onclick="window.scenario4Guide.complete()" style="flex: 1;">
                        Start Training 🚀
                    </button>
                </div>
            `;
            this.overlay.appendChild(modal);
        }

        // Render progress indicator
        renderProgress() {
            const dots = guideSteps.map((_, index) =>
                `<div class="s4-guide-progress-dot ${index === this.currentStep ? 'active' : ''}"></div>`
            ).join('');
            return `<div class="s4-guide-progress">${dots}</div>`;
        }

        // Next step
        next() {
            this.showStep(this.currentStep + 1);
        }

        // Previous step
        prev() {
            if (this.currentStep > 0) {
                this.showStep(this.currentStep - 1);
            }
        }

        // Skip guide
        skip() {
            // Create confirmation modal instead of browser confirm
            const modal = document.createElement('div');
            modal.id = 'skip-confirm-modal';
            modal.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.5);
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
            `;

            // 使用事件监听器而不是内联 onclick
            modal.innerHTML = `
                <div style="background: white; padding: 24px; border-radius: 12px; max-width: 350px; text-align: center; box-shadow: 0 4px 20px rgba(0,0,0,0.15);">
                    <h3 style="margin: 0 0 12px 0; color: #000; font-size: 18px;">⏭️ Skip Onboarding Guide?</h3>
                    <p style="margin: 0 0 20px 0; color: #666; font-size: 14px; line-height: 1.4;">
                        Are you sure you want to skip the onboarding guide? You can always restart it later.
                    </p>
                    <div style="display: flex; gap: 12px; justify-content: center;">
                        <button id="cancel-skip" style="flex: 1; padding: 12px; background: #f0f0f0; color: #000; border: 1px solid #ddd; border-radius: 8px; cursor: pointer; font-weight: 500;">
                            Cancel
                        </button>
                        <button id="confirm-skip" style="flex: 1; padding: 12px; background: #ff6b6b; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 500;">
                            Skip
                        </button>
                    </div>
                </div>
            `;

            document.body.appendChild(modal);

            // 添加事件监听器
            modal.querySelector('#cancel-skip').addEventListener('click', () => {
                modal.remove();
            });

            modal.querySelector('#confirm-skip').addEventListener('click', () => {
                modal.remove();
                showPopup('⏭️ Guide skipped');
                this.complete(); // 这里的 this 指向正确
            });
        }

        // Complete guide
        complete() {
            showPopup('✅ Scenario 4 onboarding guide completed', 'success');
            console.log('✅ Scenario 4 onboarding guide completed');
            this.markGuideCompleted();
            if (this.overlay) {
                this.overlay.style.animation = 'fadeOut 0.3s';
                setTimeout(() => {
                    if (this.overlay) {
                        this.overlay.remove();
                        this.overlay = null;
                    }
                }, 300);
            }
            this.isActive = false;

            // Add hint dot to key button
            this.addHintToStartButton();

            // === New: Automatically start training after guide completion ===
            setTimeout(() => {
                showPopup("🚀 Guide completed, automatically starting hybrid analysis training");
                console.log("🚀 Guide completed, automatically starting hybrid analysis training");
                startRealHybridTraining();
            }, 500);
        }

        // Add hint dot to start button
        addHintToStartButton() {
            setTimeout(() => {
                const startButton = document.querySelector('button[onclick="startHybridTraining()"]');
                if (startButton && !startButton.querySelector('.s4-hint-dot')) {
                    const dot = document.createElement('div');
                    dot.className = 's4-hint-dot';
                    startButton.style.position = 'relative';
                    startButton.appendChild(dot);

                    // Remove hint dot after 5 seconds
                    setTimeout(() => {
                        dot.style.animation = 'fadeOut 0.3s';
                        setTimeout(() => dot.remove(), 300);
                    }, 5000);
                }
            }, 500);
        }

        // Reset guide (for testing)
        reset() {
            try {
                localStorage.removeItem(GUIDE_STORAGE_KEY);
                showPopup('🔄 Scenario 4 guide reset, refresh to see it again');
                console.log('🔄 Scenario 4 guide reset, refresh to see it again');
            } catch (e) {
                showPopup('❌ Cannot reset guide', 'error');
                console.warn('Cannot reset guide');
            }
        }
    }

    // Create global instance
    window.scenario4Guide = new Scenario4OnboardingGuide();

    // Automatically check and start guide - delayed start to ensure Scenario 4 interface loads completely
    function autoStartGuide() {
        // Listen for Scenario 4 start event
        const originalStartScenario4 = window.startScenario4;
        if (typeof originalStartScenario4 === 'function') {
            window.startScenario4 = function() {
                // Call original function
                const result = originalStartScenario4.apply(this, arguments);

                // Delayed start of guide to ensure UI rendering is complete
                setTimeout(() => {
                    if (window.scenario4Guide.shouldShowGuide()) {
                        showPopup('🎯 Auto-starting scenario 4 guide');
                        window.scenario4Guide.start();
                    } else {
                        showPopup('✅ Guide completed or not needed');
                    }
                }, 800);

                return result;
            };
        }
    }

    // Add fadeOut animation
    const fadeOutStyle = document.createElement('style');
    fadeOutStyle.textContent = `
        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
    `;
    document.head.appendChild(fadeOutStyle);

    // Start auto guide
    autoStartGuide();

    // Export utility functions for manual calls
    window.showScenario4Guide = () => window.scenario4Guide.start();
    window.resetScenario4Guide = () => window.scenario4Guide.reset();

    showPopup('✅ Scenario 4 Onboarding Guide System initialized');
    console.log('✅ Scenario 4 Onboarding Guide System initialized');
    console.log('💡 Use window.showScenario4Guide() to manually start guide');
    console.log('💡 Use window.resetScenario4Guide() to reset guide status');
})();