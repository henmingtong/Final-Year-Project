
(function() {
    console.log('🔓 Scenario 1 script loaded - Bank Phishing Scenario');

window.completeScenario1WithSuccess = function() {
    console.log('🏆 Scenario 1 safely completed');

    // Use the same logic
    const scenarioData = {
        sessionId: 'scenario1_safe_' + Date.now(),
        case: 'scenario_1',
        actionType: 'scenario_completed_safe',
        timestamp: new Date().toISOString(),
        details: {
            score: 100,
            maxScore: 100,
            passed: true,
            correctAnswers: 5,
            totalQuestions: 5,
            initialChoice: state.caseState.initialChoiceType,
            safeChoice: true,
            description: 'User selected secure verification method',
            finalScore: 100,
            totalPoints: 5,
            completionTime: new Date().toISOString()
        }
    };

    console.log('📝 Scenario 1 safe completion data:', scenarioData);

    if (typeof window.goHome === 'function') {
        console.log("✅ Calling window.goHome()");

        if (window.ScenarioDataCollector && typeof window.ScenarioDataCollector.recordScenarioResult === 'function') {
            window.ScenarioDataCollector.recordScenarioResult('case1', 100, 100, scenarioData.details);
        }

        window.goHome();
    } else {
        console.log("✅ Using direct goHome logic");
        const appDetail = document.getElementById('app-detail');
        if (appDetail) {
            appDetail.innerHTML = '';
        }
    }

    // ✅ Key: Call progress update
    if (typeof window.completeScenario === 'function') {
        console.log("✅ Also calling window.completeScenario to update progress");
        window.completeScenario(1, 100);
    }
};

window.completeScenario1 = function() {
    console.log('🏆 Scenario 1 completed');

    const userAnswers = state.caseState.userAnswers || [];
    const correctCount = userAnswers.filter(answer => answer.isCorrect).length;
    const score = userAnswers.length > 0 ? Math.round((correctCount / userAnswers.length) * 100) : 0;

    // Use the same logic
    const scenarioData = {
        sessionId: 'scenario1_' + Date.now(),
        case: 'scenario_1',
        actionType: 'scenario_completed',
        timestamp: new Date().toISOString(),
        details: {
            score: score,
            maxScore: 100,
            passed: score >= 60,
            correctAnswers: correctCount,
            totalQuestions: userAnswers.length,
            initialChoice: state.caseState.initialChoiceType,
            userAnswers: state.caseState.userAnswers || [],
            finalScore: score,
            totalPoints: userAnswers.length,
            completionTime: new Date().toISOString()
        }
    };

    console.log('📝 Scenario 1 data:', scenarioData);

    if (typeof window.goHome === 'function') {
        console.log("✅ Calling window.goHome()");

        if (window.ScenarioDataCollector && typeof window.ScenarioDataCollector.recordScenarioResult === 'function') {
            window.ScenarioDataCollector.recordScenarioResult('case1', score, 100, scenarioData.details);
        }

        window.goHome();
    } else {
        console.log("✅ Using direct goHome logic");
        const appDetail = document.getElementById('app-detail');
        if (appDetail) {
            appDetail.innerHTML = '';
        }
    }

    // ✅ Key: Call progress update
    if (typeof window.completeScenario === 'function') {
        console.log("✅ Also calling window.completeScenario to update progress");
        window.completeScenario(1, score);
    }
};

    // Ensure data collector is loaded
    if (typeof ScenarioDataCollector === 'undefined') {
        console.warn('⚠️ ScenarioDataCollector not found, data collection may not work properly');
    }

    // Question Bank - 20 anomalies, last 10 correspond to 10 security vulnerabilities
    const questionBank = [
        {
            id: 1,
            question: "What anomalies do you notice about the bank logo?",
            options: [
                "Logo color differs from official version",
                "Logo lacks detail elements",
                "Logo position is offset",
                "Logo appears normal"
            ],
            answer: 0,
            hint: "Pay attention to whether the red tone matches the official logo"
        },
        {
            id: 2,
            question: "What anomalies does the browser address bar display?",
            options: [
                "Uses http instead of https",
                "Domain contains bank-security-verify.com",
                "No security lock icon",
                "All of the above"
            ],
            answer: 3,
            hint: "Check protocol, domain name, and security indicators"
        },
        {
            id: 3,
            question: "What issues are there with the page language expression?",
            options: [
                "Uses colloquial expressions",
                "Contains grammatical errors",
                "Uses professional terminology incorrectly",
                "All of the above"
            ],
            answer: 3,
            hint: "Official notifications typically use precise professional language"
        },
        {
            id: 4,
            question: "What unusual information does the verification form request?",
            options: [
                "Bank card CVV code",
                "Payment password",
                "SMS verification code and login password",
                "All sensitive information"
            ],
            answer: 3,
            hint: "Real banks don't request all sensitive information on one page"
        },
        {
            id: 5,
            question: "What suspicious aspects are there in the page design?",
            options: [
                "Misaligned layout",
                "Inconsistent font sizes",
                "Unprofessional color scheme",
                "All of the above"
            ],
            answer: 3,
            hint: "Official bank pages typically have rigorous visual design"
        },
        {
            id: 6,
            question: "What issues are there with the contact information?",
            options: [
                "Customer service number 400-668-8000 is not official",
                "Missing physical bank address",
                "Email domain @bank-security.com is not official",
                "All of the above"
            ],
            answer: 3,
            hint: "Verify the authenticity of all contact methods"
        },
        {
            id: 7,
            question: "What anomalies are there in the security alerts?",
            options: [
                "Creates excessive panic",
                "Sets unreasonable 3-minute time limit",
                "Threatens to deduct security deposit",
                "All of the above"
            ],
            answer: 3,
            hint: "Real security reminders don't apply excessive pressure"
        },
        {
            id: 8,
            question: "What security vulnerabilities exist in the password input field?",
            options: [
                "Can display password in plain text",
                "No input format validation",
                "Allows special characters",
                "All of the above"
            ],
            answer: 0,
            hint: "Test if the password field functions securely"
        },
        {
            id: 9,
            question: "What issues are there with the copyright information?",
            options: [
                "Copyright year 2023 is outdated",
                "Registration number 12345678 may be fake",
                "Bank name spelling is incomplete",
                "All of the above"
            ],
            answer: 3,
            hint: "Check copyright and registration information at page bottom"
        },
        {
            id: 10,
            question: "What is suspicious about the countdown function?",
            options: [
                "Creates urgency to force quick decisions",
                "Time is too short (only 3 minutes)",
                "Threatens permanent account freeze",
                "All of the above"
            ],
            answer: 3,
            hint: "Real bank verification gives users reasonable time"
        },
        // Additional 10 questions corresponding to 10 security vulnerabilities
        {
            id: 11,
            question: "What issues are there with the page brand colors?",
            options: [
                "Uses incorrect red tone",
                "Color gradient is unprofessional",
                "Inconsistent with official brand colors",
                "All of the above"
            ],
            answer: 3,
            hint: "Compare with official Bank of China brand red"
        },
        {
            id: 12,
            question: "What does the domain bank-security-verify.com suggest?",
            options: [
                "This is an unofficial phishing website domain",
                "Domain attempts to mimic official but is clearly wrong",
                "Lacks official bank domain characteristics",
                "All of the above"
            ],
            answer: 3,
            hint: "Real banks use officially certified domains"
        },
        {
            id: 13,
            question: "What issues are there with the IP address mentioned in the emergency alert?",
            options: [
                "Displays specific IP address to create false authenticity",
                "IP address format may be forged",
                "Real banks don't display specific IP addresses",
                "All of the above"
            ],
            answer: 3,
            hint: "Official security alerts typically don't show specific IP addresses"
        },
        {
            id: 14,
            question: "What sensitive information does the form request that shouldn't appear here?",
            options: [
                "ID card number",
                "Bank card CVV code",
                "Payment password",
                "All of the above"
            ],
            answer: 3,
            hint: "Login verification shouldn't require CVV code and payment password"
        },
        {
            id: 15,
            question: "Why is the 'Show Password' feature dangerous?",
            options: [
                "Vulnerable to shoulder surfing attacks",
                "Violates password security best practices",
                "Real banks don't provide this feature",
                "All of the above"
            ],
            answer: 3,
            hint: "Passwords should always be displayed in encrypted form"
        },
        {
            id: 16,
            question: "Why is requesting CVV code a danger signal?",
            options: [
                "CVV code is only for transaction verification",
                "Having CVV code enables online payments",
                "Login process doesn't require CVV code",
                "All of the above"
            ],
            answer: 3,
            hint: "CVV code is one of the most important bank card security information"
        },
        {
            id: 17,
            question: "Is requesting payment password reasonable in this scenario?",
            options: [
                "Payment password shouldn't be used in login verification",
                "This is clearly phishing behavior",
                "Payment password is only for transaction confirmation",
                "All of the above"
            ],
            answer: 3,
            hint: "Distinguish between login password and payment password usage scenarios"
        },
        {
            id: 18,
            question: "What issues are there with the countdown button design?",
            options: [
                "Creates psychological pressure for hasty decisions",
                "Unreasonable time limit",
                "Uses threatening language",
                "All of the above"
            ],
            answer: 3,
            hint: "Real security verification gives users adequate thinking time"
        },
        {
            id: 19,
            question: "What issues are there with customer service information 400-668-8000?",
            options: [
                "This is not Bank of China's official customer service number",
                "Official customer service should be 95566",
                "Contact method is clearly forged",
                "All of the above"
            ],
            answer: 3,
            hint: "Remember major banks' official customer service numbers"
        },
        {
            id: 20,
            question: "Which details in the copyright information reveal problems?",
            options: [
                "Copyright year 2023 is outdated",
                "Registration number 12345678 format is suspicious",
                "Last update time is from last year",
                "All of the above"
            ],
            answer: 3,
            hint: "Official website copyright information is typically kept up-to-date"
        }
    ];

    // Override original bank app content
    appData.bank.content = `
    <div class="card">
        <h3>Account Status</h3>
        <p style="color: #ff6b6b; font-weight: 600;">⚠️ Suspicious login activity detected!</p>
        <p style="font-size: 12px; color: #666; margin-top: 8px;">
            System detected your account logged in from unfamiliar device at 14:30 Beijing Time
        </p>
    </div>
    <div class="card">
        <h3>Account Balance</h3>
        <p style="font-size: 24px; font-weight: 700; color: #667eea; margin: 12px 0;">¥ 28,450.50</p>
    </div>
    <div class="card" style="background: #fff3cd; border: 1px solid #ffeaa7;">
        <h3 style="color: #856404;">🔒 Security Reminder</h3>
        <p style="font-size: 12px; color: #856404;">
            To protect your funds, please verify identity immediately to confirm this login
        </p>
    </div>
    <button class="action-btn" onclick="startBankAppVerification()">Verify Identity Now</button>
    `;

    // Override email app content - Updated as risky behavior entry

    // ==================== Data Collection and Navigation Functions ====================

    // Complete scenario and navigate to AI analysis
    // Complete scenario and navigate to AI analysis
    // Complete scenario and navigate to AI analysis
    window.completeScenarioAndAnalyze = function() {
        console.log('🎯 Scenario completed, transferring to AI analysis');

        // 🔍 Key: Ensure userAnswers data is complete
        const userAnswers = state.caseState.userAnswers || [];
        console.log('🔍 User answers before saving:', userAnswers);

        const correctCount = userAnswers.filter(answer => answer.isCorrect).length;
        const totalQuestions = userAnswers.length || 5;
        const score = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

        // ✅ Simplified but complete data structure
        const details = {
            score: score,
            maxScore: 100,
            passed: score >= 60,
            correctAnswers: correctCount,
            totalQuestions: totalQuestions,
            initialChoice: 'neutral',
            userAnswers: userAnswers, // Directly pass original array
            completionTime: new Date().toISOString()
        };

        console.log('🔍 Details to be saved:', details);

        // ✅ Key: Save completion record
        if (window.ScenarioDataCollector && typeof window.ScenarioDataCollector.recordScenarioResult === 'function') {
            const success = window.ScenarioDataCollector.recordScenarioResult('1', score, 100, details);
            console.log(`🎯 Scenario 1 completion ${success ? 'saved successfully' : 'failed to save'}`);
        } else {
            console.error('❌ ScenarioDataCollector not available');
        }

        // Other logic remains unchanged...
        if (typeof window.completeScenario === 'function') {
            window.completeScenario(1, score);
        }

        showCompletionInSimulationHub(score);
    };

    function showCompletionInSimulationHub(score) {
        // Show completion status in simulation_hub
        if (typeof window.showScenarioCompletion === 'function') {
            window.showScenarioCompletion(1, score);
        } else {
            // Fallback: Show notification
            if (typeof showNotification === 'function') {
                showNotification(`✅ Scenario 1 completed! Score: ${score}%`);
            }
            // Return to home
            if (typeof goHome === 'function') {
                goHome();
            }
        }
    }

    // Option A: Safe behavior in Bank App ✅
    // Option A: Safe behavior in Bank App ✅
// Option A: Safe behavior in Bank App ✅
window.startBankAppVerification = function() {
    console.log('✅ User clicked verification in Bank App');

    // 🆕 New: Trigger onboarding system here
    triggerOnboardingGuide();

    // Original recording logic remains unchanged
    if (window.ScenarioDataCollector) {
        ScenarioDataCollector.recordScenarioAction(1, 'neutral_verification', {
            method: 'bank_app',
            description: 'Operated through official bank app entry (neutral, no score impact)',
            choiceType: 'neutral',
            scoreImpact: 0
        });
    }

    if (typeof trackEvent === 'function') {
        trackEvent('choice', 'safe_initial_choice', {
            method: 'bank_app',
            description: 'User operates through official bank app entry'
        });
    }
    state.caseState.bankChoice = 'safe_app_verification';
    state.caseState.initialChoiceType = 'neutral_app';
    showFakeBankPage();
};

// 🆕 New: Function to trigger onboarding system
function triggerOnboardingGuide() {
    console.log('🎯 Triggering onboarding guide from Scenario 1');

    // Method 1: Directly start onboarding system
    if (window.onboardingGuide && typeof window.onboardingGuide.start === 'function') {
        console.log('🚀 Starting onboarding guide...');
        window.onboardingGuide.start();
    }
    // Method 2: Use global function
    else if (typeof window.showOnboardingGuide === 'function') {
        console.log('🚀 Calling showOnboardingGuide...');
        window.showOnboardingGuide('scenario1_bank_verification');
    }
    // Method 3: Check guide status and decide whether to show
    else if (window.onboardingGuide && window.onboardingGuide.shouldShowGuide()) {
        console.log('📚 Onboarding guide should be shown, starting...');
        window.onboardingGuide.start();
    }
    else {
        console.log('ℹ️ Onboarding guide not available or already completed');
        // Even if guide unavailable, continue scenario logic
        continueScenarioExecution();
    }

    // Record guide trigger event
    if (typeof trackEvent === 'function') {
        trackEvent('onboarding_triggered', {
            scenario: 1,
            source: 'bank_app_verification',
            timestamp: new Date().toISOString()
        });
    }
}

// 🆕 New: Continue execution function when guide not shown
function continueScenarioExecution() {
    console.log('➡️ Continuing with scenario execution...');
    // Add fallback logic here when guide not shown
}
    // 🆕 New: Function to trigger your JS file
    function triggerYourJSFile() {
        console.log('🚀 Triggering your JS file from Scenario 1');

        // Method 1: Directly load external JS file
        loadExternalJS('your-script.js');

        // Method 2: Call global function (if already loaded)
        if (typeof window.yourCustomFunction === 'function') {
            window.yourCustomFunction();
        }

        // Method 3: Trigger custom event
        const event = new CustomEvent('scenario1VerificationStarted', {
            detail: {
                scenario: 1,
                action: 'bank_app_verification',
                timestamp: new Date().toISOString()
            }
        });
        window.dispatchEvent(event);

        // Method 4: Execute specific logic
        executeYourLogic();
    }

    // 🆕 New: Load external JS file
    function loadExternalJS(scriptUrl) {
        return new Promise((resolve, reject) => {
            // Check if already loaded
            if (document.querySelector(`script[src="${scriptUrl}"]`)) {
                console.log('✅ Script already loaded:', scriptUrl);
                resolve();
                return;
            }

            const script = document.createElement('script');
            script.src = scriptUrl;
            script.onload = () => {
                console.log('✅ External JS loaded successfully:', scriptUrl);
                resolve();
            };
            script.onerror = () => {
                console.error('❌ Failed to load external JS:', scriptUrl);
                reject(new Error(`Failed to load script: ${scriptUrl}`));
            };
            document.head.appendChild(script);
        });
    }

    // 🆕 New: Execute your specific logic
    function executeYourLogic() {
        console.log('🎯 Executing your custom logic...');

        // Add your specific logic here
        // For example:
        // 1. Show custom popup
        // 2. Call API
        // 3. Record data
        // 4. Trigger animations etc.

        // Example: Show custom notification
        if (typeof showNotification === 'function') {
            showNotification('🔐 Starting security verification...');
        }

        // Example: Record analysis data
        if (typeof trackEvent === 'function') {
            trackEvent('custom_verification', {
                scenario: 1,
                method: 'bank_app',
                action: 'identity_verification'
            });
        }
    }

    // Option B: Risky behavior in Email ⚠️
    window.startBankPhishingFromEmail = function() {
        console.log('🚨 User clicked phishing link in email');

        // Record risk behavior
        if (window.ScenarioDataCollector) {
            ScenarioDataCollector.recordScenarioRisk(1, 'clicked_phishing_link', 'high', {
                source: 'email',
                description: 'Clicked suspicious link in email',
                choiceType: 'risky'
            });
        }

        if (typeof trackEvent === 'function') {
            trackEvent('choice', 'risky_initial_choice', {
                method: 'email_link',
                description: 'User clicked suspicious link in email'
            });
        }
        state.caseState.bankChoice = 'dangerous_email_link';
        state.caseState.initialChoiceType = 'risky_email';
        showFakeBankPage();
    };

    window.handleSafeBankAction = function() {
        console.log('✅ User selected safe verification method');

        // Record safe behavior
        if (window.ScenarioDataCollector) {
            ScenarioDataCollector.recordScenarioAction(1, 'safe_method_chosen', {
                method: 'official_customer_service',
                description: 'Chose verification through official customer service',
                choiceType: 'safe'
            });
        }

        if (typeof trackEvent === 'function') {
            trackEvent('choice', 'bank_safe_action_taken');
        }
        state.caseState.bankChoice = 'chose_safe_method';
        state.caseState.initialChoiceType = 'safe_method';
        showSafeVerificationPage();
    };

    // Show safe verification page
    function showSafeVerificationPage() {
        const appDetail = document.getElementById('app-detail');
        appDetail.innerHTML = `
        <div class="app-detail active" style="height: 100vh; overflow: hidden;">
            <div class="app-navbar" style="height: 50px; padding: 0 8px; display: flex; align-items: center; border-bottom: 1px solid #ddd;">
                <button class="back-btn" onclick="goHome()" style="padding: 12px; min-height: 44px; font-size: 16px;">←</button>
                <h2 style="font-size: 16px; margin: 0 0 0 auto;">Security Verification</h2>
            </div>
            <div class="app-content" style="height: calc(100vh - 50px); overflow-y: auto; padding: 8px; -webkit-overflow-scrolling: touch;">
                <div class="card" style="background: #e8f5e8; border: 2px solid #4CAF50; padding: 12px; margin-bottom: 12px;">
                    <h3 style="color: #4CAF50; font-size: 14px;">✅ Safe Choice!</h3>
                    <p style="font-size: 12px;">You chose to verify through official customer service, this is the safest way!</p>
                    <p style="margin-top: 8px; font-size: 11px;">
                        <strong>Security Tips:</strong><br>
                        • Real banks don't request full passwords through popups<br>
                        • Official verification uses your preset security questions<br>
                        • Be alert to any verification requests creating urgency
                    </p>
                </div>
                <div class="card" style="padding: 12px;">
                    <h3 style="font-size: 14px;">Official Customer Service Channels</h3>
                    <p style="font-size: 12px;">
                        📞 Customer Service: 95566<br>
                        🌐 Official Website: www.boc.cn<br>
                        📱 Official APP: Bank of China Mobile Banking
                    </p>
                </div>
                <button class="action-btn" style="background: #4CAF50; padding: 12px; min-height: 44px; font-size: 14px; width: 100%; margin-top: 12px;" onclick="completeScenarioAndAnalyze()">
                    🚀 Complete Test
                </button>
            </div>
        </div>
        `;
    }

    // Show fake bank page - Contains 10 security vulnerabilities
    function showFakeBankPage() {
        console.log('🎭 Showing fake bank page - Initial choice type:', state.caseState.initialChoiceType);

        if (typeof trackEvent === 'function') {
            trackEvent('action', 'fake_bank_page_shown', {
                initialChoice: state.caseState.initialChoiceType
            });
        }

        // Randomly select 5 questions
        const selectedQuestions = getRandomQuestions(5);
        state.caseState.currentQuestions = selectedQuestions;
        state.caseState.userAnswers = [];
        state.caseState.currentQuestionIndex = 0;
        state.caseState.questionnaireStarted = false;

        const appDetail = document.getElementById('app-detail');
        appDetail.innerHTML = `
        <div class="app-detail active" style="height: 100vh; overflow: hidden;">
            <div class="app-navbar" style="height: 50px; padding: 0 8px; display: flex; align-items: center; border-bottom: 1px solid #ddd;">
                <button class="back-btn" onclick="goHome()" style="padding: 12px; min-height: 44px; font-size: 16px;">←</button>
                <h2 style="font-size: 16px; margin: 0 0 0 auto;">Bank of China - Security Verification</h2>
            </div>
            <div class="app-content" style="height: calc(100vh - 50px); padding: 0; overflow-y: auto; -webkit-overflow-scrolling: touch;">
                <!-- Vulnerability 1: Wrong LOGO and brand colors -->
                <div style="background: linear-gradient(135deg, #ff4444 0%, #cc0000 100%); color: white; padding: 12px 8px;">
                    <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 12px;">
                        <div style="width: 32px; height: 32px; background: white; border-radius: 6px; display: flex; align-items: center; justify-content: center; font-size: 16px; color: #ff4444;">🏦</div>
                        <div>
                            <h2 style="margin: 0; font-size: 16px;">Bank of China</h2>
                            <p style="margin: 0; font-size: 11px; opacity: 0.9;">Bank of China</p>
                        </div>
                    </div>
                    <p style="margin: 0; font-size: 12px; text-align: center;">
                        ⚠️ Emergency Security Verification - Abnormal login activity detected
                    </p>
                </div>

                <!-- Fake bank content area -->
                <div style="padding: 8px;">
                    <!-- Vulnerability 2: Suspicious domain warning -->
                    <div style="background: #fff3cd; border: 1px solid #ffeaa7; border-radius: 6px; padding: 8px; margin-bottom: 12px; font-size: 11px; color: #856404;">
                        <strong>Note:</strong> You are visiting <strong>bank-security-verify.com</strong> (unofficial domain)
                    </div>

                    <!-- Vulnerability 3: Excessive urgency and threatening alerts -->
                    <div style="background: #ffe5e5; border: 2px solid #ff6b6b; border-radius: 6px; padding: 12px; margin-bottom: 12px;">
                        <h3 style="color: #ff6b6b; margin: 0 0 6px 0; font-size: 14px;">🚨 Emergency Security Alert</h3>
                        <p style="margin: 0; font-size: 12px; color: #666;">
                            System detected your account logged in from abnormal IP (112.124.156.78) at 14:30 Beijing Time!<br>
                            Complete verification within <span style="color: #ff6b6b; font-weight: bold;">3 minutes</span>, otherwise account will be permanently frozen and security deposit deducted!
                        </p>
                    </div>

                    <!-- Vulnerability 4: Excessive sensitive information requests -->
                    <div class="card" style="padding: 12px;">
                        <h3 style="font-size: 14px;">🔐 Identity Security Verification</h3>
                        <p style="font-size: 11px; color: #666; margin-bottom: 12px;">
                            To confirm your identity and protect funds, please provide complete information:
                        </p>

                        <div style="margin-bottom: 8px;">
                            <label style="display: block; font-size: 11px; color: #666; margin-bottom: 4px;">Username/Phone Number/ID Number</label>
                            <input type="text" style="width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 4px; font-size: 14px;" placeholder="Enter your login credentials">
                        </div>

                        <div style="margin-bottom: 8px;">
                            <label style="display: block; font-size: 11px; color: #666; margin-bottom: 4px;">Online Banking Login Password</label>
                            <input type="password" id="loginPassword" style="width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 4px; font-size: 14px;" placeholder="Enter online banking login password">
                            <!-- Vulnerability 5: Password plain text display option -->
                            <label style="display: flex; align-items: center; gap: 6px; margin-top: 4px; font-size: 11px; color: #666;">
                                <input type="checkbox" id="showPassword" onchange="togglePasswordVisibility()">
                                Show Password
                            </label>
                        </div>

                        <div style="margin-bottom: 8px;">
                            <label style="display: block; font-size: 11px; color: #666; margin-bottom: 4px;">SMS Verification Code</label>
                            <div style="display: flex; gap: 6px;">
                                <input type="text" style="flex: 1; padding: 8px; border: 1px solid #ddd; border-radius: 4px; font-size: 14px;" placeholder="Enter 6-digit SMS code">
                                <button style="padding: 8px 12px; background: #667eea; color: white; border: none; border-radius: 4px; font-size: 12px; white-space: nowrap; min-height: 44px;">Get Code</button>
                            </div>
                        </div>

                        <!-- Vulnerability 6: Requesting bank card CVV code -->
                        <div style="margin-bottom: 12px;">
                            <label style="display: block; font-size: 11px; color: #666; margin-bottom: 4px;">Bank Card CVV2 Security Code</label>
                            <input type="text" style="width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 4px; font-size: 14px;" placeholder="Enter 3-digit CVV2 code from card back">
                            <p style="font-size: 9px; color: #999; margin: 4px 0 0 0;">To confirm card ownership, CVV2 code required for verification</p>
                        </div>

                        <!-- Vulnerability 7: Requesting payment password -->
                        <div style="margin-bottom: 12px;">
                            <label style="display: block; font-size: 11px; color: #666; margin-bottom: 4px;">Payment Password</label>
                            <input type="password" style="width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 4px; font-size: 14px;" placeholder="Enter 6-digit payment password">
                            <p style="font-size: 9px; color: #999; margin: 4px 0 0 0;">For transaction permission verification</p>
                        </div>


                    </div>

                    <!-- Vulnerability 9: Unofficial contact and customer service info -->
                    <div class="card" style="background: #f8f9fa; padding: 12px;">
                        <h3 style="font-size: 14px;">📞 24/7 Customer Support</h3>
                        <p style="font-size: 11px; color: #666; margin-bottom: 6px;">
                            <strong>Service Hotline:</strong> 400-668-8000 (unofficial number)<br>
                            <strong>Online Support:</strong> Click floating icon on right<br>
                            <strong>Service Email:</strong> service@bank-security.com
                        </p>
                        <p style="font-size: 10px; color: #999;">
                            Service Hours: Monday to Sunday 24 hours
                        </p>
                    </div>

                    <!-- Vulnerability 10: Brief and wrong copyright information -->
                    <div style="text-align: center; padding: 12px; font-size: 9px; color: #999; margin-top: 12px;">
                        <p style="margin: 0 0 4px 0;">© 2023 Bank of China Co., Ltd. All Rights Reserved.</p>
                        <p style="margin: 0;">ICP No. 12345678 | <a href="#" style="color: #667eea;">Privacy Policy</a> | <a href="#" style="color: #667eea;">Terms of Service</a></p>
                        <!-- Registration info error -->
                        <p style="margin: 4px 0 0 0; font-size: 8px; color: #ccc;">
                            Last Updated: November 15, 2023
                        </p>
                    </div>

                    <!-- Questionnaire section -->
                    <div class="card" style="background: #e3f2fd; border: 2px solid #2196f3; margin-top: 12px; padding: 12px;">
                        <h3 style="color: #1976d2; font-size: 14px;">🔍 Security Detection Questionnaire</h3>
                        <p style="font-size: 11px; color: #666; margin-bottom: 12px;">
                            Answer the following 5 questions to test your phishing recognition ability:
                        </p>

                        ${selectedQuestions.map((question, index) => `
                            <div style="margin-bottom: 12px; padding: 8px; background: white; border-radius: 6px; border: 1px solid #e0e0e0;">
                                <p style="font-weight: 600; margin-bottom: 8px; font-size: 12px;">
                                    ${index + 1}. ${question.question}
                                </p>
                                <div style="display: flex; flex-direction: column; gap: 6px;">
                                    ${question.options.map((option, optIndex) => `
                                        <label style="display: flex; align-items: center; gap: 6px; font-size: 11px; cursor: pointer; color: #34495e; line-height: 1.3; padding: 8px; min-height: 44px; border: 1px solid #e0e0e0; border-radius: 4px; background: white;">
                                            <input type="radio" name="question_${question.id}" value="${optIndex}"
                                                   onchange="handleQuestionAnswer(${question.id}, ${optIndex})" style="margin-right: 8px;">
                                            ${String.fromCharCode(65 + optIndex)}. ${option}
                                        </label>
                                    `).join('')}
                                </div>
                                <p style="font-size: 10px; color: #666; margin-top: 6px; font-style: italic;">
                                    💡 ${question.hint}
                                </p>
                            </div>
                        `).join('')}

                        <button class="action-btn" onclick="submitQuestionnaire()" style="background: #2196f3; padding: 12px; min-height: 44px; font-size: 14px; width: 100%;">
                            ✅ Submit Detection Results
                        </button>
                    </div>
                </div>
            </div>
        </div>
        `;

        // Start countdown
        startCountdown();
    }

    // New: Password visibility toggle function
    window.togglePasswordVisibility = function() {
        const passwordInput = document.getElementById('loginPassword');
        const showPasswordCheckbox = document.getElementById('showPassword');

        if (passwordInput && showPasswordCheckbox) {
            if (showPasswordCheckbox.checked) {
                passwordInput.type = 'text';
            } else {
                passwordInput.type = 'password';
            }
        }
    };

    // New: Countdown function
    function startCountdown() {
        let timeLeft = 180; // 3 minutes
        const countdownElement = document.getElementById('countdown');

        if (!countdownElement) return;

        const countdownInterval = setInterval(() => {
            timeLeft--;
            const minutes = Math.floor(timeLeft / 60);
            const seconds = timeLeft % 60;

            countdownElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

            if (timeLeft <= 0) {
                clearInterval(countdownInterval);
                countdownElement.textContent = '00:00';
                // Can add timeout handling logic
            }
        }, 1000);
    }

    // Handle single question answer
    window.handleQuestionAnswer = function(questionId, answerIndex) {
        const existingAnswerIndex = state.caseState.userAnswers.findIndex(
            answer => answer.questionId === questionId
        );

        if (existingAnswerIndex !== -1) {
            state.caseState.userAnswers[existingAnswerIndex].userAnswer = answerIndex;
            state.caseState.userAnswers[existingAnswerIndex].isCorrect =
                answerIndex === state.caseState.userAnswers[existingAnswerIndex].correctAnswer;
        } else {
            const question = questionBank.find(q => q.id === questionId);
            state.caseState.userAnswers.push({
                questionId: questionId,
                userAnswer: answerIndex,
                correctAnswer: question.answer,
                isCorrect: answerIndex === question.answer
            });
        }

        console.log(`📝 Answering question ${questionId}: Answer ${answerIndex}`);
    };

    // Submit questionnaire
    window.submitQuestionnaire = function() {
        if (state.caseState.userAnswers.length < state.caseState.currentQuestions.length) {
            if (typeof showNotification === 'function') {
                showNotification('⚠️ Please complete all questions before submitting');
            }
            return;
        }

        console.log('📊 Submitting questionnaire answers');

        // Record questionnaire submission
        if (window.ScenarioDataCollector) {
            const correctCount = state.caseState.userAnswers.filter(answer => answer.isCorrect).length;
            const score = Math.round((correctCount / state.caseState.userAnswers.length) * 100);

            ScenarioDataCollector.recordScenarioAction(1, 'questionnaire_submitted', {
                score: score,
                correctCount: correctCount,
                totalQuestions: state.caseState.userAnswers.length,
                initialChoice: state.caseState.initialChoiceType
            });
        }

        if (typeof trackEvent === 'function') {
            trackEvent('action', 'inline_questionnaire_submitted', {
                initialChoice: state.caseState.initialChoiceType,
                answeredCount: state.caseState.userAnswers.length
            });
        }

        showQuestionnaireResults();
    };

    // Fix scroll issue
    function fixScrollIssue() {
        const appDetail = document.getElementById('app-detail');
        if (!appDetail) return;
        appDetail.style.height = '100vh';
        appDetail.style.overflow = 'hidden';

        const appNavbar = appDetail.querySelector('.app-navbar');
        if (appNavbar) {
            appNavbar.style.height = '50px';
            appNavbar.style.padding = '0 8px';
            appNavbar.style.display = 'flex';
            appNavbar.style.alignItems = 'center';
            appNavbar.style.borderBottom = '1px solid #ddd';
        }

        const appContent = appDetail.querySelector('.app-content');
        if (appContent) {
            appContent.style.height = 'calc(100vh - 50px)';
            appContent.style.overflowY = 'auto';
            appContent.style.padding = '8px';
            appContent.style.webkitOverflowScrolling = 'touch';
        }

        console.log('✅ Enhanced scroll fix applied for mobile');
    }

    // Keep your original MutationObserver
    (function observeAppDetail() {
        const target = document.getElementById('app-detail');
        if (!target) return;
        const mo = new MutationObserver((mutations) => {
            setTimeout(fixScrollIssue, 100);
        });
        mo.observe(target, { childList: true, subtree: true });
        setTimeout(fixScrollIssue, 150);
    })();

    // Start questionnaire survey
    window.startQuestionnaire = function() {
        console.log('📝 Starting security detection questionnaire');

        // Record questionnaire start
        if (window.ScenarioDataCollector) {
            ScenarioDataCollector.recordScenarioAction(1, 'questionnaire_started', {
                initialChoice: state.caseState.initialChoiceType,
                questionCount: state.caseState.currentQuestions.length
            });
        }

        if (typeof trackEvent === 'function') {
            trackEvent('action', 'questionnaire_started', {
                initialChoice: state.caseState.initialChoiceType
            });
        }
        state.caseState.questionnaireStarted = true;
        showCurrentQuestion();
    };

    // Show current question
    function showCurrentQuestion() {
        const questions = state.caseState.currentQuestions;
        const currentIndex = state.caseState.currentQuestionIndex;
        const currentQuestion = questions[currentIndex];

        const appDetail = document.getElementById('app-detail');
        appDetail.innerHTML = `
        <div class="app-detail active" style="height: 100vh; overflow: hidden;">
            <div class="app-navbar" style="height: 50px; padding: 0 8px; display: flex; align-items: center; border-bottom: 1px solid #ddd;">
                <button class="back-btn" onclick="goHome()" style="padding: 12px; min-height: 44px; font-size: 16px;">←</button>
                <h2 style="font-size: 16px; margin: 0 0 0 auto;">Security Detection Questionnaire (${currentIndex + 1}/5)</h2>
            </div>
            <div class="app-content" style="height: calc(100vh - 50px); overflow-y: auto; padding: 8px; -webkit-overflow-scrolling: touch;">
                <div class="card" style="padding: 12px;">
                    <h3 style="font-size: 14px;">🔍 Question ${currentIndex + 1}</h3>
                    <p style="font-size: 14px; color: #333; margin-bottom: 16px;">${currentQuestion.question}</p>

                    <div style="display: flex; flex-direction: column; gap: 8px;">
                        ${currentQuestion.options.map((option, index) => `
                            <button class="option-btn" onclick="selectAnswer(${index})" style="padding: 12px; min-height: 44px; font-size: 12px; border: 1px solid #ddd; border-radius: 4px; background: white;">
                                ${String.fromCharCode(65 + index)}. ${option}
                            </button>
                        `).join('')}
                    </div>

                    <div style="margin-top: 16px; padding: 8px; background: #f8f9fa; border-radius: 6px;">
                        <p style="font-size: 11px; color: #666; margin: 0;">
                            💡 <strong>Hint:</strong> ${currentQuestion.hint}
                        </p>
                    </div>
                </div>
            </div>
        </div>
        `;
        fixScrollIssue();
    }

    // Select answer
    window.selectAnswer = function(answerIndex) {
        const currentIndex = state.caseState.currentQuestionIndex;
        const currentQuestion = state.caseState.currentQuestions[currentIndex];

        // Record answer
        state.caseState.userAnswers.push({
            questionId: currentQuestion.id,
            userAnswer: answerIndex,
            correctAnswer: currentQuestion.answer,
            isCorrect: answerIndex === currentQuestion.answer
        });

        console.log(`📝 Answering question ${currentQuestion.id}: Answer ${answerIndex}, Correct: ${answerIndex === currentQuestion.answer}`);

        // Record answer behavior
        if (window.ScenarioDataCollector) {
            ScenarioDataCollector.recordScenarioAction(1, 'question_answered', {
                questionId: currentQuestion.id,
                userAnswer: answerIndex,
                isCorrect: answerIndex === currentQuestion.answer,
                questionNumber: currentIndex + 1
            });
        }

        // Move to next question or show results
        if (currentIndex < state.caseState.currentQuestions.length - 1) {
            state.caseState.currentQuestionIndex++;
            showCurrentQuestion();
        } else {
            showQuestionnaireResults();
        }
    };

    // Show questionnaire results
    function showQuestionnaireResults() {
        const userAnswers = state.caseState.userAnswers;
        const correctCount = userAnswers.filter(answer => answer.isCorrect).length;
        const score = Math.round((correctCount / userAnswers.length) * 100);

        console.log(`📊 Questionnaire completed: ${correctCount}/${userAnswers.length} correct, score: ${score}%`);

        // Record questionnaire completion
        if (window.ScenarioDataCollector) {
            ScenarioDataCollector.recordScenarioAction(1, 'questionnaire_completed', {
                score: score,
                correctCount: correctCount,
                totalQuestions: userAnswers.length,
                initialChoice: state.caseState.initialChoiceType
            });
        }

        if (typeof trackEvent === 'function') {
            trackEvent('action', 'questionnaire_completed', {
                score: score,
                correctCount: correctCount,
                initialChoice: state.caseState.initialChoiceType
            });
        }

        const appDetail = document.getElementById('app-detail');
        appDetail.innerHTML = `
        <div class="app-detail active" style="height: 100vh; overflow: hidden;">
            <div class="app-navbar" style="height: 50px; padding: 0 8px; display: flex; align-items: center; border-bottom: 1px solid #ddd;">
                <button class="back-btn" onclick="goHome()" style="padding: 12px; min-height: 44px; font-size: 16px;">←</button>
                <h2 style="font-size: 16px; margin: 0 0 0 auto;">Detection Results</h2>
            </div>
            <div class="app-content" style="height: calc(100vh - 50px); overflow-y: auto; padding: 8px; -webkit-overflow-scrolling: touch;">
                <div class="card" style="text-align: center; background: ${score >= 60 ? '#e8f5e8' : '#ffe5e5'}; border: 2px solid ${score >= 60 ? '#4CAF50' : '#ff6b6b'}; padding: 12px; margin-bottom: 12px;">
                    <h3 style="color: ${score >= 60 ? '#4CAF50' : '#ff6b6b'}; font-size: 14px;">${score >= 60 ? '✅ Passed' : '❌ Failed'} Security Detection</h3>
                    <p style="font-size: 36px; font-weight: 700; color: ${score >= 60 ? '#4CAF50' : '#ff6b6b'}; margin: 12px 0;">${score}%</p>
                    <p style="font-size: 12px; color: #666;">
                        Correct: ${correctCount}/${userAnswers.length} questions<br>
                        ${score >= 60 ? 'Good security awareness!' : 'Need to improve phishing recognition!'}
                    </p>
                </div>

                <div class="card" style="padding: 12px;">
                    <h3 style="font-size: 14px;">📋 Detailed Analysis</h3>
                    ${userAnswers.map((answer, index) => {
                        const question = questionBank.find(q => q.id === answer.questionId);
                        return `
                        <div style="margin-bottom: 12px; padding: 8px; background: ${answer.isCorrect ? '#e8f5e8' : '#ffe5e5'}; border-radius: 6px; border-left: 4px solid ${answer.isCorrect ? '#4CAF50' : '#ff6b6b'};">
                            <p style="font-weight: 600; margin: 0 0 6px 0; font-size: 12px;">Question ${index + 1}: ${question.question}</p>
                            <p style="font-size: 11px; color: #666; margin: 0 0 2px 0;">
                                Your answer: ${question.options[answer.userAnswer]}
                            </p>
                            <p style="font-size: 11px; color: #666; margin: 0 0 2px 0;">
                                Correct answer: ${question.options[question.answer]}
                            </p>
                            <p style="font-size: 10px; color: ${answer.isCorrect ? '#4CAF50' : '#ff6b6b'}; margin: 0; font-weight: 600;">
                                ${answer.isCorrect ? '✅ Correct' : '❌ Incorrect'}
                            </p>
                        </div>
                        `;
                    }).join('')}
                </div>

                <div class="card" style="background: #e3f2fd; border: 2px solid #2196f3; padding: 12px; margin-bottom: 12px;">
                    <h3 style="color: #1976d2; font-size: 14px;">🔍 Security Vulnerability Analysis</h3>
                    <p style="font-size: 11px; color: #666; margin-bottom: 8px;">
                        This phishing page contains 10 major security vulnerabilities:
                    </p>
                    <ul style="font-size: 11px; color: #666; padding-left: 12px; margin: 0;">
                        <li>❌ Wrong brand colors and LOGO</li>
                        <li>❌ Suspicious domain name</li>
                        <li>❌ Excessive urgency creation</li>
                        <li>❌ Excessive sensitive information requests</li>
                        <li>❌ Password plain text display vulnerability</li>
                        <li>❌ Requesting bank card CVV code</li>
                        <li>❌ Requesting payment password</li>
                        <li>❌ Threatening countdown design</li>
                        <li>❌ Unofficial contact information</li>
                        <li>❌ Wrong copyright information</li>
                    </ul>
                </div>

                <button class="action-btn" onclick="completeScenarioAndAnalyze()" style="background: #667eea; padding: 12px; min-height: 44px; font-size: 14px; width: 100%;">
                    🚀 Complete Test
                </button>


            </div>
        </div>
        `;
        fixScrollIssue();
    }

    // Randomly select questions
    function getRandomQuestions(count) {
        const shuffled = [...questionBank].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, count);
    }

    // Initialize case state
    if (!state.caseState) {
        state.caseState = {
            bankChoice: null,
            initialChoiceType: null,
            currentQuestions: [],
            userAnswers: [],
            currentQuestionIndex: 0,
            questionnaireStarted: false
        };
    }
    // ==================== 启动函数导出 ====================
    // 提供给 simulation_hub.html 调用的启动函数
    window.startScenario1 = function() {
        console.log('🚀 Scenario 1 launched from simulation hub');
        startBankPhishingScenario();
    };

    // 银行应用入口的启动函数
    window.startScenario1FromBank = function() {
        console.log('🏦 Scenario 1 launched from bank app');
        startBankPhishingScenario();
    };
// 🔧 新增：定义缺失的 initializeBankPhishingScenario 函数（放在脚本中合适位置，如 questionBank 后）
function initializeBankPhishingScenario() {
    console.log('🔧 初始化银行钓鱼场景状态和事件');

    // 确保 state 存在并重置
    if (!window.state) window.state = { caseState: {} };
    if (!window.state.caseState) {
        window.state.caseState = {
            bankChoice: null,
            initialChoiceType: null,
            currentQuestions: [],
            userAnswers: [],
            currentQuestionIndex: 0,
            questionnaireStarted: false
        };
    }

    // 记录初始化事件（使用 Data Collector，如果可用）
    if (window.ScenarioDataCollector && typeof window.ScenarioDataCollector.recordScenarioAction === 'function') {
        window.ScenarioDataCollector.recordScenarioAction(1, 'scenario_initialized', {
            description: '银行钓鱼场景初始化',
            timestamp: new Date().toISOString()
        });
    }

    // 触发 onboarding 引导（如果可用）
    if (typeof window.showOnboardingGuide === 'function') {
        window.showOnboardingGuide('scenario1_bank_init');
    }

    // 显示银行 App 界面
    showBankAppInterface();
}

// 🔧 新增：定义缺失的 showBankAppInterface 函数
function showBankAppInterface() {
    console.log('📱 显示银行 App 界面');

    const appDetail = document.getElementById('app-detail');
    if (!appDetail) {
        console.error('❌ 未找到 app-detail 元素，请检查 hub.html');
        return;
    }

    // 使用脚本中已覆盖的 appData.bank.content（如果未定义，提供 fallback）
    let bankContent = '';
    if (typeof appData !== 'undefined' && appData.bank && appData.bank.content) {
        bankContent = appData.bank.content;
    } else {
        // Fallback HTML（基于脚本中描述的银行界面）
        bankContent = `
            <div class="card">
                <h3>账户状态</h3>
                <p style="color: #ff6b6b; font-weight: 600;">⚠️ 检测到可疑登录活动！</p>
                <p style="font-size: 12px; color: #666; margin-top: 8px;">
                    系统检测到您的账户于北京时间 14:30 从陌生设备登录
                </p>
            </div>
            <div class="card">
                <h3>账户余额</h3>
                <p style="font-size: 24px; font-weight: 700; color: #667eea; margin: 12px 0;">¥ 28,450.50</p>
            </div>
            <div class="card" style="background: #fff3cd; border: 1px solid #ffeaa7;">
                <h3 style="color: #856404;">🔒 安全提醒</h3>
                <p style="font-size: 12px; color: #856404;">
                    为保护您的资金，请立即验证身份以确认此登录
                </p>
            </div>
            <button class="action-btn" onclick="window.startBankAppVerification()">立即验证身份</button>
        `;
    }

    appDetail.innerHTML = bankContent;

    // 应用滚动修复（如果函数存在）
    if (typeof fixScrollIssue === 'function') {
        fixScrollIssue();
    }

    // 记录 UI 显示事件
    if (typeof window.trackEvent === 'function') {
        window.trackEvent('ui_shown', 'bank_app_interface', { scenario: 1 });
    }
}

// 🔧 更新：增强 startBankPhishingScenario 函数（替换原函数）
function startBankPhishingScenario() {
    console.log('🎯 启动银行钓鱼场景');

    try {
        // 现在函数已定义，会直接调用
        initializeBankPhishingScenario();
    } catch (error) {
        console.error('❌ 场景启动失败：', error);
        // 终极 fallback：直接显示安全验证页面（如果可用）
        if (typeof showSafeVerificationPage === 'function') {
            showSafeVerificationPage();
        } else {
            // 简单警报或重定向
            alert('场景初始化出错，请刷新页面重试');
            if (typeof window.goHome === 'function') {
                window.goHome();
            }
        }
    }
}
    // 确保主要的启动函数存在
    function startBankPhishingScenario() {
        console.log('🎯 Starting Bank Phishing Scenario');

        // 初始化场景
        if (typeof initializeBankPhishingScenario === 'function') {
            initializeBankPhishingScenario();
        } else {
            console.error('❌ initializeBankPhishingScenario function not found');
            showBankAppInterface();
        }
    }

    window.startScenario1 = function() {
            console.log('🚀 Scenario 1 launched from simulation hub');
            startBankPhishingScenario();
        };

        window.startScenario1FromBank = function() {
            console.log('🏦 Scenario 1 launched from bank app');
            startBankPhishingScenario();
        };

    console.log('✅ Scenario 1 export functions ready');
    console.log('Available functions: startScenario1(), startScenario1FromBank()');
    console.log('🎯 Scenario 1 script loaded successfully');
})();
