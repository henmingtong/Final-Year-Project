
/**
 * 🎯 Onboarding Guide System
 * For the first visit guide to scenario 1
 * Modification: Only keep the last screen (information guide step), and add slide trace animation when content is displayed
 * Addition: Finger slide unlock animation (simulate phone slide password lock tutorial effect, modified to slide from bottom to top)
 */

(function() {
    console.log('📚 Onboarding Guide System loaded');

    // Check if the guide has been completed
    const GUIDE_STORAGE_KEY = 'scenario1_guide_completed';

    // CSS style injection
    function injectStyles() {
        if (document.getElementById('onboarding-styles')) return;

        const style = document.createElement('style');
        style.id = 'onboarding-styles';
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

            @keyframes slideInFromRight {
                from {
                    opacity: 0;
                    transform: translateX(100%);
                }
                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }

            @keyframes slideTrace {
                0% {
                    transform: translateX(0);
                    box-shadow: 0 0 0 rgba(102, 126, 234, 0);
                }
                50% {
                    transform: translateX(20px);
                    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.3);
                }
                100% {
                    transform: translateX(0);
                    box-shadow: 0 0 0 rgba(102, 126, 234, 0);
                }
            }

            /* Modification: Finger slide unlock animation, sliding from bottom to top */
            @keyframes fingerSlide {
                0% {
                    transform: translateY(100%);
                    opacity: 0;
                }
                20% {
                    opacity: 1;
                }
                80% {
                    opacity: 1;
                }
                100% {
                    transform: translateY(-100%);
                    opacity: 0;
                }
            }

            @keyframes unlockBar {
                0% {
                    background: linear-gradient(180deg, #ddd 0%, #ddd 100%);
                }
                100% {
                    background: linear-gradient(180deg, #667eea 0%, #667eea 100%);
                }
            }

            .finger-slide-demo {
                position: relative;
                width: 100%;
                height: 80px;
                background: #f0f0f0;
                border-radius: 12px;
                margin: 16px 0;
                overflow: hidden;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 14px;
                color: #666;
                flex-direction: column;
            }

            .unlock-bar {
                position: absolute;
                left: 0;
                top: 0;
                width: 4px;
                height: 100%;
                background: #ddd;
                animation: unlockBar 1.5s ease-out forwards;
            }

            .finger-icon {
                position: absolute;
                font-size: 32px;
                animation: fingerSlide 2s ease-in-out infinite;
            }

            .finger-icon::after {
                content: '👆';
            }

            .slide-label {
                z-index: 1;
                text-align: center;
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

            .guide-overlay {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0, 0, 0, 0.85);
                z-index: 9999;
                animation: fadeIn 0.3s;
            }

            .guide-modal {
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

            .guide-spotlight {
                position: absolute;
                border: 3px solid #667eea;
                border-radius: 12px;
                pointer-events: none;
                animation: pulse 2s infinite;
                z-index: 10001;
            }

            .guide-arrow {
                font-size: 48px;
                animation: bounce 1s infinite;
                text-align: center;
                margin-bottom: 16px;
            }

            .guide-bubble {
                position: absolute;
                background: white;
                padding: 12px 16px;
                border-radius: 12px;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
                font-size: 14px;
                color: #333;
                max-width: 200px;
                z-index: 10002;
                animation: fadeIn 0.3s;
            }

            .guide-bubble::before {
                content: '';
                position: absolute;
                bottom: -8px;
                left: 50%;
                transform: translateX(-50%);
                width: 0;
                height: 0;
                border-left: 8px solid transparent;
                border-right: 8px solid transparent;
                border-top: 8px solid white;
            }

            .hint-dot {
                position: absolute;
                width: 12px;
                height: 12px;
                background: #FF4444;
                border-radius: 50%;
                top: -6px;
                right: -6px;
                z-index: 10;
            }

            .hint-dot::before {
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

            .guide-btn {
                padding: 12px 24px;
                border: none;
                border-radius: 8px;
                font-size: 14px;
                cursor: pointer;
                transition: all 0.3s;
            }

            .guide-btn-primary {
                background: #667eea;
                color: white;
            }

            .guide-btn-primary:hover {
                background: #5568d3;
                transform: translateY(-2px);
            }

            .guide-btn-secondary {
                background: #e0e0e0;
                color: #666;
            }

            .guide-btn-skip {
                background: transparent;
                color: #999;
                text-decoration: underline;
            }

            .guide-progress {
                display: flex;
                justify-content: center;
                gap: 8px;
                margin: 16px 0;
            }

            .guide-progress-dot {
                width: 8px;
                height: 8px;
                border-radius: 50%;
                background: #ddd;
                transition: all 0.3s;
            }

            .guide-progress-dot.active {
                background: #667eea;
                width: 24px;
                border-radius: 4px;
            }

            .video-guide-container {
                position: relative;
                width: 100%;
                background: #f5f5f5;
                border-radius: 12px;
                overflow: hidden;
                margin: 16px 0;
            }

            .video-placeholder {
                width: 100%;
                height: 200px;
                display: flex;
                align-items: center;
                justify-content: center;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                font-size: 48px;
            }

            /* Addition: Pseudo-element for slide trace animation */
            .slide-trace {
                position: relative;
                overflow: hidden;
            }

            .slide-trace::after {
                content: '';
                position: absolute;
                top: 0;
                left: -100%;
                width: 100%;
                height: 100%;
                background: linear-gradient(90deg, transparent, rgba(102, 126, 234, 0.1), transparent);
                animation: slideTrace 2s ease-in-out infinite;
            }

            .info-content {
                animation: slideInFromRight 0.6s ease-out;
            }
        `;
        document.head.appendChild(style);
    }

    // Guide step configuration (only keep the last step)
    const guideSteps = [
        {
            type: 'info',
            title: '🔍 Start Detection',
            content: 'After entering the page, you need to:<br>1️⃣ Observe bank features<br>2️⃣ Slide the screen down<br>3️⃣ Answer the 5 questions below and get a safety score',
            highlight: null
        }
    ];

    // Main guide class
    class OnboardingGuide {
        constructor() {
            this.currentStep = 0;
            this.overlay = null;
            this.isActive = false;
        }

        // Check if guide needs to be shown
        shouldShowGuide() {
            // Development mode: always show
            // return true;

            // Production mode: check local storage
            try {
                const completed = localStorage.getItem(GUIDE_STORAGE_KEY);
                return !completed;
            } catch (e) {
                // If cannot access localStorage, show guide
                return true;
            }
        }

        // Mark guide as completed
        markGuideCompleted() {
            try {
                localStorage.setItem(GUIDE_STORAGE_KEY, 'true');
            } catch (e) {
                console.warn('Cannot save guide completion status');
            }
        }

        // Start guide
        start() {
            if (this.isActive) return;

            console.log('🎯 Starting onboarding guide');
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
            this.overlay.className = 'guide-overlay';
            this.overlay.onclick = (e) => {
                if (e.target === this.overlay) {
                    // Click background does not close
                }
            };

            if (step.type === 'video') {
                this.showVideoStep(step);
            } else if (step.type === 'highlight') {
                this.showHighlightStep(step);
            } else if (step.type === 'info') {
                this.showInfoStep(step);
            }

            document.body.appendChild(this.overlay);
        }

        // Video guide step
        showVideoStep(step) {
            const modal = document.createElement('div');
            modal.className = 'guide-modal';
            modal.innerHTML = `
                <h3 style="margin: 0 0 16px 0; color: #333;">${step.title}</h3>
                <div class="video-guide-container">
                    <div class="video-placeholder">${step.video}</div>
                </div>
                <p style="color: #666; font-size: 14px; line-height: 1.6; margin: 16px 0;">
                    ${step.content}
                </p>
                ${this.renderProgress()}
                <div style="display: flex; gap: 12px; margin-top: 16px;">
                    <button class="guide-btn guide-btn-skip" onclick="window.onboardingGuide.skip()">
                        Skip Guide
                    </button>
                    <button class="guide-btn guide-btn-primary" onclick="window.onboardingGuide.next()" style="flex: 1;">
                        Next Step →
                    </button>
                </div>
            `;
            this.overlay.appendChild(modal);
        }

        // Highlight guide step
        showHighlightStep(step) {
            const modal = document.createElement('div');
            modal.className = 'guide-modal';
            modal.style.top = '30%';

            modal.innerHTML = `
                <h3 style="margin: 0 0 12px 0; color: #333;">${step.title}</h3>
                <p style="color: #666; font-size: 14px; line-height: 1.6; margin: 0 0 16px 0;">
                    ${step.content}
                </p>
                ${this.renderProgress()}
                <div style="display: flex; justify-content: space-between; gap: 12px; margin-top: 16px;">
                    <button class="guide-btn guide-btn-secondary" onclick="window.onboardingGuide.prev()" ${this.currentStep === 0 ? 'disabled' : ''}>
                        ← Previous Step
                    </button>
                    <button class="guide-btn guide-btn-skip" onclick="window.onboardingGuide.skip()">
                        Skip
                    </button>
                    <button class="guide-btn guide-btn-primary" onclick="window.onboardingGuide.next()">
                        Next Step →
                    </button>
                </div>
            `;
            this.overlay.appendChild(modal);

            // Add highlight area
            if (step.highlight) {
                setTimeout(() => {
                    const element = document.querySelector(step.highlight);
                    if (element) {
                        const rect = element.getBoundingClientRect();
                        const spotlight = document.createElement('div');
                        spotlight.className = 'guide-spotlight';
                        spotlight.style.top = `${rect.top - 10}px`;
                        spotlight.style.left = `${rect.left - 10}px`;
                        spotlight.style.width = `${rect.width + 20}px`;
                        spotlight.style.height = `${rect.height + 20}px`;
                        this.overlay.appendChild(spotlight);

                        // Add arrow
                        if (step.arrow) {
                            const arrow = document.createElement('div');
                            arrow.className = 'guide-arrow';
                            arrow.textContent = step.arrow;
                            arrow.style.position = 'absolute';
                            arrow.style.top = step.arrowPosition.top || `${rect.top - 60}px`;
                            arrow.style.left = step.arrowPosition.left || `${rect.left + rect.width / 2 - 24}px`;
                            this.overlay.appendChild(arrow);
                        }
                    }
                }, 100);
            }
        }

        // Information guide step (add slide animation, trace effect, and finger slide unlock demo)
        showInfoStep(step) {
            const modal = document.createElement('div');
            modal.className = 'guide-modal';
            modal.innerHTML = `
                <h3 style="margin: 0 0 16px 0; color: #333;">${step.title}</h3>
                <div class="finger-slide-demo">
                    <div class="unlock-bar"></div>
                    <div class="finger-icon"></div>
                </div>
                <div class="slide-trace">
                    <div class="info-content" style="color: #666; font-size: 14px; line-height: 1.8; margin: 0 0 16px 0;">
                        ${step.content}
                    </div>
                </div>
                ${this.renderProgress()}
                <div style="display: flex; justify-content: flex-end; gap: 12px; margin-top: 16px;">
                    <button class="guide-btn guide-btn-primary" onclick="window.onboardingGuide.complete()" style="flex: 1;">
                        Start Experience 🚀
                    </button>
                </div>
            `;
            this.overlay.appendChild(modal);
        }

        // Render progress indicator
        renderProgress() {
            const dots = guideSteps.map((_, index) => 
                `<div class="guide-progress-dot ${index === this.currentStep ? 'active' : ''}"></div>`
            ).join('');
            return `<div class="guide-progress">${dots}</div>`;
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
            if (confirm('Are you sure you want to skip the onboarding guide?')) {
                this.complete();
            }
        }

        // Complete guide
        complete() {
            console.log('✅ Onboarding guide completed');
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

            // Add animation hint dots to key elements
            this.addHintDots();
        }

        // Add hint dots to key elements
        addHintDots() {
            const hints = [
                { selector: '.bank-app', text: '✅ Safe Entry' },
                { selector: '.email-app', text: '⚠️ Risk Entry' }
            ];

            hints.forEach((hint, index) => {
                setTimeout(() => {
                    const element = document.querySelector(hint.selector);
                    if (element) {
                        const dot = document.createElement('div');
                        dot.className = 'hint-dot';
                        element.style.position = 'relative';
                        element.appendChild(dot);

                        // Remove hint dot after 5 seconds
                        setTimeout(() => {
                            dot.style.animation = 'fadeOut 0.3s';
                            setTimeout(() => dot.remove(), 300);
                        }, 5000);
                    }
                }, index * 500);
            });
        }

        // Reset guide (for testing)
        reset() {
            try {
                localStorage.removeItem(GUIDE_STORAGE_KEY);
                console.log('🔄 Guide reset, refresh to see it again');
            } catch (e) {
                console.warn('Cannot reset guide');
            }
        }
    }

    // Create global instance
    window.onboardingGuide = new OnboardingGuide();

    // Auto check and start guide
    function autoStartGuide() {
        // Wait for DOM to load
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                setTimeout(() => {
                    if (window.onboardingGuide.shouldShowGuide()) {
                        window.onboardingGuide.start();
                    }
                }, 500);
            });
        } else {
            setTimeout(() => {
                if (window.onboardingGuide.shouldShowGuide()) {
                    window.onboardingGuide.start();
                }
            }, 500);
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

    // Export utility functions for manual call
    window.showOnboardingGuide = () => window.onboardingGuide.start();
    window.resetOnboardingGuide = () => window.onboardingGuide.reset();

    console.log('✅ Onboarding Guide System initialized');
    console.log('💡 Use window.showOnboardingGuide() to manually start guide');
    console.log('💡 Use window.resetOnboardingGuide() to reset guide status');
})();
