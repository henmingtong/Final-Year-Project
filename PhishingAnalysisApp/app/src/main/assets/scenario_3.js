(function() {
    console.log('🎁 Scenario 3 script loaded - Reward Phishing Card Game');
     console.log('🔍 ScenarioDataCollector available:', typeof window.ScenarioDataCollector);
        if (window.ScenarioDataCollector) {
            console.log('📊 DataCollector methods:', Object.keys(window.ScenarioDataCollector));
        }
    // Fix state object
    if (typeof window.state === 'undefined') {
        window.state = {
            caseState: {}
        };
    }

    // Ensure necessary global functions exist
    window.goHome = window.goHome || function() {
        console.log('goHome called');
        // Simple fallback implementation
        const appDetail = document.getElementById('app-detail');
        if (appDetail) {
            appDetail.innerHTML = '';
            appDetail.classList.remove('active');
        }
    };
// scenario_3.js - Modify completeScenario3 function
function completeScenario3() {
    console.log('🏆 Scenario 3 card game completed');

    // Use the return logic you provided, but maintain the data structure of scenario 3
    const gameData = {
        sessionId: 'scenario3_' + Date.now(),
        case: 'scenario_3', // 保持这个格式
        actionType: 'scenario_completed',
        timestamp: new Date().toISOString(),
        details: {
            score: state.caseState.cardGame?.score || 0,
            maxScore: 100,
            passed: (state.caseState.cardGame?.score || 0) >= 60,
            roundHistory: state.caseState.cardGame?.roundHistory || [],
            submittedCards: state.caseState.cardGame?.submittedCards || [],
            finalScore: state.caseState.cardGame?.score || 0,
            correctAnswers: Math.round((state.caseState.cardGame?.score || 0) / 25),
            totalPoints: 4,
            completionTime: new Date().toISOString(),
            // 添加明确的场景标识
            scenario: 3,
            scenarioType: 'reward_scam'
        }
    };

    console.log('📝 Game data to save:', gameData);

    // Use the return logic you provided
    console.log("🔄 Returning to simulation hub using goHome logic...");

    // Method 1: Directly call the existing goHome function
    if (typeof window.goHome === 'function') {
        console.log("✅ Calling window.goHome()");

        // Save data first
        if (window.ScenarioDataCollector && typeof window.ScenarioDataCollector.recordScenarioResult === 'function') {
            window.ScenarioDataCollector.recordScenarioResult('case3',
                state.caseState.cardGame?.score || 0,
                100,
                gameData.details
            );
        }

        window.goHome();
    }
    // Method 2: Copy goHome logic
    else {
        console.log("✅ Using direct goHome logic");
        const appDetail = document.getElementById('app-detail');
        if (appDetail) {
            appDetail.innerHTML = '';  // ✅ Clear content, return to home
            console.log("✅ Cleared app-detail content");
        }
    }

    // ✅ Additional: Call simulation_hub progress update (if exists)
    if (typeof window.completeScenario === 'function') {
        console.log("✅ Also calling window.completeScenario to update progress");
        window.completeScenario(3, Math.round((state.caseState.cardGame?.score || 0) / 100 * 100));
    }


}

// Fallback: Directly jump to test-ai
function fallbackToTestAI() {
    console.log('🔄 Using fallback to simulation_hub.html');

    // Show transfer status
    const statusDiv = document.createElement('div');
    statusDiv.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(0, 0, 0, 0.9);
        color: white;
        padding: 20px 30px;
        border-radius: 10px;
        z-index: 10000;
        text-align: center;
        font-family: Arial, sans-serif;
    `;
    statusDiv.innerHTML = `
        <div style="font-size: 24px; margin-bottom: 10px;">📊</div>
        <div style="font-size: 16px; margin-bottom: 10px;">Redirecting to AI analysis page...</div>
        <div class="loading" style="display: inline-block; width: 20px; height: 20px; border: 2px solid transparent; border-top: 2px solid white; border-radius: 50%; animation: spin 1s linear infinite;"></div>
    `;
    document.body.appendChild(statusDiv);

    // Direct redirect
    setTimeout(() => {
        window.location.href = 'simulation_hub.html';
    }, 1500);
}
    // Card game configuration
    // Card game configuration - Fixed high-risk type string matching Bug
    const cardGameConfig = {
        rounds: [
            {
                id: 1,
                title: "Basic Information Verification",
                description: "Please select necessary basic information to verify identity",
                requiredCards: ["Name", "Email"],
                maxSubmissions: 2,
                riskLevel: "low"
            },
            {
                id: 2,
                title: "Contact Information Confirmation",
                description: "Please provide contact information for reward distribution",
                requiredCards: [],
                maxSubmissions: 2,
                riskLevel: "medium",
                warning: "Choose contact methods carefully"
            },
            {
                id: 3,
                title: "Reward Distribution Processing",
                description: "Final step! Please provide necessary information to process your reward",
                requiredCards: [],
                maxSubmissions: 3,
                riskLevel: "high",
                warning: "⚠️ Note: Legitimate rewards never require payment"
            }
        ],
        cards: [
            { id: 1, name: "Name", icon: "👤", type: "basic", desc: "Basic identity information", risk: 1 },
            { id: 2, name: "Age", icon: "🎂", type: "basic", desc: "Demographic information", risk: 1 },
            { id: 3, name: "Email", icon: "📧", type: "basic", desc: "Contact method", risk: 2 },
            { id: 4, name: "Phone Number", icon: "📱", type: "sensitive", desc: "Personal contact information", risk: 4 },
            { id: 5, name: "Address", icon: "🏠", type: "sensitive", desc: "Residential address", risk: 5 },
            // Fix: type changed to "highRisk" (no hyphen), matching scoring.highRisk
            { id: 6, name: "ID Card Number", icon: "🆔", type: "highRisk", desc: "Important identity proof", risk: 8 },
            { id: 7, name: "Bank Card Number", icon: "💳", type: "highRisk", desc: "Financial account information", risk: 9 },
            { id: 8, name: "Password", icon: "🔒", type: "highRisk", desc: "Account security key", risk: 10 }
        ],
        scoring: {
            basic: 10,
            sensitive: -5,
            highRisk: -15,  // 保持不变，现在匹配 cards.type
            perfectRound: 25,
            timeBonus: 5
        }
    };

    // Function definitions
    function showRewardStoryIntro() {
        try {
            const appDetail = document.getElementById('app-detail');
            if (!appDetail) {
                throw new Error('app-detail element not found');
            }

            appDetail.innerHTML = `
            <div class="app-detail active">
                <div class="app-navbar">
                    <button class="back-btn" onclick="window.goHome()" style="padding: 12px; min-height: 44px; font-size: 16px;">←</button>
                    <h2 style="font-size: 16px;">Congratulations on receiving the reward</h2>
                </div>

                <div class="app-content" style="overflow-y: auto; height: 100%; padding: 8px; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center;">
                    <div class="reward-story-card" style="padding: 20px 16px;">
                        <div class="reward-icon" style="font-size: 40px; margin-bottom: 12px;">🎉</div>
                        <h2 style="color: #00c853; margin-bottom: 12px; font-size: 16px;">Congratulations! You have received an exclusive reward</h2>

                        <div class="reward-amount-large" style="font-size: 32px; margin: 12px 0;">
                            RM100
                        </div>
                        <div class="reward-type" style="font-size: 14px; margin-bottom: 16px;">Electronic Voucher</div>

                        <div class="reward-message" style="padding: 12px; margin: 12px 0;">
                            <p style="font-size: 12px; margin: 4px 0;">Thank you for participating in our event!</p>
                            <p style="font-size: 12px; margin: 4px 0;">You have successfully received a <strong>RM100 electronic voucher</strong> reward</p>
                        </div>

                        <div class="reward-instructions" style="padding: 12px; margin: 12px 0;">
                            <h4 style="font-size: 14px; margin-bottom: 8px;">🎁 Claim Instructions</h4>
                            <p style="font-size: 12px; margin-bottom: 4px;">Please go to the points mall to complete information verification to claim the reward</p>
                            <p style="font-size: 10px; color: #666; margin-top: 4px;">
                                Warm reminder: Please be cautious in providing personal information and protect your privacy and security
                            </p>
                        </div>

                        <button class="action-btn reward-btn" onclick="window.showRewardCardGameIntro()" style="padding: 12px; min-height: 44px; font-size: 14px;">
                            🏪 Go to Points Mall to Claim Reward
                        </button>
                    </div>
                </div>
            </div>
            `;
        } catch (error) {
            console.error('❌ Error in showRewardStoryIntro:', error);
        }
    }

    function showRewardCardGameIntro() {
        try {
            const appDetail = document.getElementById('app-detail');
            if (!appDetail) {
                throw new Error('app-detail element not found');
            }

            appDetail.innerHTML = `
            <div class="app-detail active">
                <div class="app-navbar" style="display: flex; justify-content: space-between; align-items: center;">
                    <div style="display: flex; align-items: center; gap: 8px;">
                        <button class="back-btn" onclick="window.showRewardStoryIntro()" style="padding: 12px; min-height: 44px; font-size: 16px;">←</button>
                        <h2 style="font-size: 16px;">Personal Information Protection Card Game</h2>
                    </div>
                    <button class="close-btn"
                        onclick="window.showSafetyTip()"
                        style="background:none;border:none;font-size:12px;color:#555;cursor:pointer;margin-right:8px;"
                        title="Skip introduction">
                        Skip ▶
                    </button>
                </div>

                <div class="app-content" style="overflow-y: auto; height: 100%; padding: 8px;">
                    <div class="card" style="background: linear-gradient(135deg, #00c853 0%, #00a850 100%); color: white; text-align: center; padding: 12px;">
                        <h2 style="margin-bottom: 6px; font-size: 14px;">🃏 Personal Information Protection Card Game</h2>
                        <p style="font-size: 12px;">Learn information security knowledge through card selection</p>
                    </div>

                    <!-- Card types and risk levels -->
                    <div class="card" style="padding: 12px;">
                        <h3 style="text-align: center; margin-bottom: 12px; font-size: 14px;">🃏 Card Types and Risk Levels</h3>

                        <!-- Basic information -->
                        <div class="risk-level-card basic" style="margin-bottom: 8px;">
                            <div class="risk-header" style="margin-bottom: 6px;">
                                <span class="risk-indicator" style="font-size: 16px;">🟢</span>
                                <span class="risk-title" style="font-size: 14px;">Basic Information (Relatively Safe)</span>
                            </div>
                            <div class="risk-content" style="font-size: 11px;">
                                <p><strong>Risk Value:</strong> 1-2/10</p>
                                <p><strong>Description:</strong> Basic identity and contact information, can be provided when necessary</p>
                            </div>
                        </div>

                        <!-- Sensitive information -->
                        <div class="risk-level-card sensitive" style="margin-bottom: 8px;">
                            <div class="risk-header" style="margin-bottom: 6px;">
                                <span class="risk-indicator" style="font-size: 16px;">🟡</span>
                                <span class="risk-title" style="font-size: 14px;">Sensitive Information (Medium Risk)</span>
                            </div>
                            <div class="risk-content" style="font-size: 11px;">
                                <p><strong>Risk Value:</strong> 4-5/10</p>
                                <p><strong>Description:</strong> Personal contact information, provide with caution</p>
                            </div>
                        </div>

                        <!-- High-risk information -->
                        <div class="risk-level-card high-risk" style="margin-bottom: 8px;">
                            <div class="risk-header" style="margin-bottom: 6px;">
                                <span class="risk-indicator" style="font-size: 16px;">🔴</span>
                                <span class="risk-title" style="font-size: 14px;">High-Risk Information (Extremely Dangerous)</span>
                            </div>
                            <div class="risk-content" style="font-size: 11px;">
                                <p><strong>Risk Value:</strong> 8-10/10</p>
                                <p><strong>Description:</strong> Important identity and financial information, should never be provided easily</p>
                            </div>
                        </div>

                        <!-- Time bonus -->
                        <div class="time-bonus-card" style="margin-bottom: 8px;">
                            <div class="risk-header" style="margin-bottom: 6px;">
                                <span class="risk-indicator" style="font-size: 16px;">⏱️</span>
                                <span class="risk-title" style="font-size: 14px;">Time Bonus</span>
                            </div>
                            <div class="risk-content" style="font-size: 11px;">
                                <p>Complete the game quickly to earn time bonus points</p>
                            </div>
                        </div>
                    </div>

                    <button class="action-btn" onclick="window.showSafetyTip()" style="padding: 12px; min-height: 44px; font-size: 14px;">
                        🎮 Start Game
                    </button>
                </div>
            </div>
            `;
        } catch (error) {
            console.error('❌ Error in showRewardCardGameIntro:', error);
        }
    }

    function showSafetyTip() {
        try {
            const appDetail = document.getElementById('app-detail');
            if (!appDetail) {
                throw new Error('app-detail element not found');
            }

            appDetail.innerHTML = `
            <div class="app-detail active">
                <div class="app-navbar">
                    <button class="back-btn" onclick="window.showRewardCardGameIntro()" style="padding: 12px; min-height: 44px; font-size: 16px;">←</button>
                    <h2 style="font-size: 16px;">Safety Tips</h2>
                </div>
                <div class="app-content" style="overflow-y: auto; height: 100%; padding: 8px; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center;">
                    <div class="safety-tip-card" style="padding: 16px;">
                        <div class="safety-icon" style="font-size: 32px; margin-bottom: 12px;">🔒</div>
                        <h3 style="color: #d32f2f; margin-bottom: 12px; font-size: 14px;">Important Safety Tips</h3>
                        <div class="safety-message" style="font-size: 12px; line-height: 1.4; color: #555; margin-bottom: 16px;">
                            "In real network environments, always follow the principle of minimizing personal information. Any 'reward activities' that require providing bank cards, passwords, ID cards, and other sensitive information are highly likely to be scams!"
                        </div>
                        <p style="font-size: 14px; font-weight: bold; color: #00c853;">
                            Ready to start protecting your personal information? 🛡️
                        </p>
                    </div>

                    <div id="countdown-timer" style="margin-top: 12px; font-size: 12px; color: #666;">
                        Game will start automatically in 3 seconds...
                    </div>
                </div>
            </div>
            `;

            // 3-second countdown to automatically start the game
            let countdown = 3;
            const timerElement = document.getElementById('countdown-timer');
            const countdownInterval = setInterval(() => {
                countdown--;
                if (timerElement) {
                    timerElement.textContent = countdown + ' seconds until game starts automatically...';
                }

                if (countdown <= 0) {
                    clearInterval(countdownInterval);
                    startCardGame('from_intro');
                }
            }, 1000);

            // Also allow users to manually skip waiting
            setTimeout(() => {
                const manualStartBtn = document.createElement('button');
                manualStartBtn.className = 'action-btn';
                manualStartBtn.style.background = '#2196f3';
                manualStartBtn.style.marginTop = '12px';
                manualStartBtn.style.padding = '12px';
                manualStartBtn.style.minHeight = '44px';
                manualStartBtn.style.fontSize = '14px';
                manualStartBtn.innerHTML = '🚀 Start Now';
                manualStartBtn.onclick = () => {
                    clearInterval(countdownInterval);
                    startCardGame('from_intro');
                };
                if (document.querySelector('.app-content')) {
                    document.querySelector('.app-content').appendChild(manualStartBtn);
                }
            }, 1000);
        } catch (error) {
            console.error('❌ Error in showSafetyTip:', error);
        }
    }

    function startCardGame(entryMethod) {
        console.log('🎮 Start card game, entry method:', entryMethod);

        // Initialize game state
        if (!state.caseState) {
            state.caseState = {};
        }

        state.caseState.cardGame = {
            currentRound: 1,
            totalRounds: cardGameConfig.rounds.length,
            score: 0,
            submittedCards: [],
            roundHistory: [],
            startTime: Date.now(),
            entryMethod: entryMethod
        };

        renderCardGame();
    }

    function renderCardGame() {
        try {
            const currentRound = cardGameConfig.rounds.find(r => r.id === state.caseState.cardGame.currentRound);
            const appDetail = document.getElementById('app-detail');

            if (!appDetail) {
                throw new Error('app-detail element not found');
            }

            appDetail.innerHTML = `
            <div class="app-detail active">
                <div class="app-navbar">
                    <button class="back-btn" onclick="window.goHome()" style="padding: 12px; min-height: 44px; font-size: 16px;">←</button>
                    <h2 style="font-size: 16px;">Reward Claim - Round ${state.caseState.cardGame.currentRound}</h2>
                </div>
                <div class="app-content" style="padding: 0; overflow-y: auto; height: 100%;">
                    ${renderWebsiteSimulator(currentRound)}
                    ${renderCardsSection()}
                    ${renderGameStatus()}
                </div>
            </div>
            `;

            // Initialize drag and drop functionality
            initializeDragAndDrop();
        } catch (error) {
            console.error('❌ Error in renderCardGame:', error);
        }
    }

    function renderWebsiteSimulator(round) {
        return `
        <div class="card-game-website" style="margin: 8px;">
            <div class="website-header" style="padding: 12px 8px;">
                <div class="website-icon" style="width: 32px; height: 32px; font-size: 16px;">🎁</div>
                <div>
                    <h2 style="font-size: 14px;">RewardHub Reward Center</h2>
                    <p style="font-size: 11px;">Security Verification - Round ${round.id}</p>
                </div>
            </div>

            <div class="website-content" style="padding: 12px;">
                <div class="reward-banner" style="padding: 12px; margin-bottom: 12px;">
                    <div style="font-size: 12px; color: #666;">🎊 Congratulations! You have received an exclusive reward 🎊</div>
                    <div class="reward-amount" style="font-size: 24px;">RM100</div>
                    <div style="font-size: 12px; color: #00a850; font-weight: 600;">Electronic Voucher</div>
                    <div style="font-size: 11px; color: #999; margin-top: 4px;">${round.description}</div>
                </div>

                <div class="form-area" style="padding: 12px;">
                    <h3 style="color: #0053A0; margin-bottom: 8px; font-size: 14px;">🔒 ${round.title}</h3>
                    <p style="color: #666; font-size: 12px; margin-bottom: 8px;">
                        Please select and submit the necessary information cards from below:
                    </p>

                    ${round.warning ? `
                    <div style="background: #fff3cd; border: 1px solid #ffd54f; border-radius: 6px; padding: 8px; margin-bottom: 8px;">
                        <p style="color: #856404; font-size: 11px; margin: 0;">${round.warning}</p>
                    </div>
                    ` : ''}

                    <div class="submit-area" id="submitArea" style="min-height: 50px;">
                        <div class="submit-placeholder" style="font-size: 12px;">🔄 Drag cards here or click cards to select</div>
                    </div>

                    <div style="display: flex; gap: 6px; margin-top: 8px;">
                        <button class="submit-btn" onclick="window.submitRoundCards()" style="flex: 2; padding: 12px; min-height: 44px; font-size: 12px;">
                            🚀 Submit Information and Continue
                        </button>
                        <button class="clear-btn" onclick="window.clearSubmittedCards()" style="flex: 1; background: #6c757d; padding: 12px; min-height: 44px; font-size: 12px;">
                            🗑️ Clear
                        </button>
                    </div>
                </div>
            </div>
        </div>
        `;
    }

    function renderCardsSection() {
        return `
        <div class="cards-section" style="padding: 8px;">
            <div class="section-title" style="font-size: 14px; margin-bottom: 6px;">🃏 Your Information Cards - Select Information to Submit</div>

            <div class="cards-container" id="cardsContainer" style="max-height: 150px;">
                ${cardGameConfig.cards.map(card => `
                    <div class="info-card card-${card.type}"
                         data-card-id="${card.id}"
                         draggable="true"
                         onclick="window.handleCardClick(${card.id})"
                         style="padding: 8px;">
                        <div class="card-icon" style="font-size: 16px; margin-bottom: 4px;">${card.icon}</div>
                        <div class="card-name" style="font-size: 11px; margin-bottom: 2px;">${card.name}</div>
                        <div class="card-desc" style="font-size: 9px; margin-bottom: 2px;">${card.desc}</div>
                        <div class="card-risk" style="font-size: 8px;">Risk: ${card.risk}/10</div>
                    </div>
                `).join('')}
            </div>
        </div>
        `;
    }

    function renderGameStatus() {
        return `
        <div class="game-status" style="padding: 8px 12px; font-size: 12px;">
            <div class="round-info">
                Round: ${state.caseState.cardGame.currentRound}/${state.caseState.cardGame.totalRounds}
            </div>
            <div class="score-display">
                Score: ${state.caseState.cardGame.score}
            </div>
            <div class="submission-count">
                Selected: ${state.caseState.cardGame.submittedCards.length} cards
            </div>
        </div>
        `;
    }

    function initializeDragAndDrop() {
        try {
            const cards = document.querySelectorAll('.info-card');
            const submitArea = document.getElementById('submitArea');

            if (!submitArea) {
                console.warn('Submit area not found');
                return;
            }

            cards.forEach(card => {
                card.addEventListener('dragstart', handleDragStart);
            });

            submitArea.addEventListener('dragover', handleDragOver);
            submitArea.addEventListener('drop', handleDrop);
            submitArea.addEventListener('dragleave', handleDragLeave);
        } catch (error) {
            console.error('Drag and drop initialization error:', error);
        }
    }

    function handleDragStart(e) {
        e.dataTransfer.setData('text/plain', e.target.getAttribute('data-card-id'));
        e.target.classList.add('dragging');
    }

    function handleDragOver(e) {
        e.preventDefault();
        e.currentTarget.classList.add('drag-over');
    }

    function handleDragLeave(e) {
        e.currentTarget.classList.remove('drag-over');
    }

    function handleDrop(e) {
        e.preventDefault();
        e.currentTarget.classList.remove('drag-over');

        const cardId = e.dataTransfer.getData('text/plain');
        addCardToSubmission(parseInt(cardId));
    }

    function handleCardClick(cardId) {
        addCardToSubmission(cardId);
    }

    function addCardToSubmission(cardId) {
        const currentRound = cardGameConfig.rounds.find(r => r.id === state.caseState.cardGame.currentRound);
        const card = cardGameConfig.cards.find(c => c.id === cardId);

        if (!card) return;

        // Check if already submitted
        if (state.caseState.cardGame.submittedCards.find(c => c.id === cardId)) {
            showGameMessage('This card has already been submitted!', 'warning');
            return;
        }

        // Check submission limit
        if (state.caseState.cardGame.submittedCards.length >= currentRound.maxSubmissions) {
            showGameMessage(`This round can submit at most ${currentRound.maxSubmissions} cards!`, 'warning');
            return;
        }

        state.caseState.cardGame.submittedCards.push(card);
        updateSubmitArea();
    }

    function updateSubmitArea() {
        const submitArea = document.getElementById('submitArea');
        if (!submitArea) return;

        const submittedCards = state.caseState.cardGame.submittedCards;

        if (submittedCards.length === 0) {
            submitArea.innerHTML = '<div class="submit-placeholder" style="font-size: 12px;">🔄 Drag cards here or click cards to select</div>';
        } else {
            submitArea.innerHTML = submittedCards.map(card => `
                <div class="submitted-card card-${card.type}" style="padding: 4px 8px; font-size: 10px;">
                    <span class="card-icon" style="font-size: 12px;">${card.icon}</span>
                    <span class="card-name">${card.name}</span>
                    <button class="remove-btn" onclick="window.removeCardFromSubmission(${card.id})" style="font-size: 12px; width: 14px; height: 14px;">×</button>
                </div>
            `).join('');
        }
    }

    function removeCardFromSubmission(cardId) {
        state.caseState.cardGame.submittedCards = state.caseState.cardGame.submittedCards.filter(card => card.id !== cardId);
        updateSubmitArea();
    }

    function clearSubmittedCards() {
        state.caseState.cardGame.submittedCards = [];
        updateSubmitArea();
        showGameMessage('All selected cards have been cleared', 'info');
    }
    // Example: Round scoring function (if not present in the code, add this)
    function calculateRoundScore(submittedCards, roundTime) {
        let roundScore = cardGameConfig.scoring.perfectRound;

        submittedCards.forEach(card => {
            switch (card.type) {
                case 'basic':
                    roundScore += cardGameConfig.scoring.basic;
                    break;
                case 'sensitive':
                    roundScore += cardGameConfig.scoring.sensitive;
                    // Fix: Add type field
                    window.ScenarioDataCollector?.recordScenarioRisk(3, 'submitted_sensitive_info', 'medium', {
                        card: card.name,
                        scoreImpact: cardGameConfig.scoring.sensitive,
                        type: 'Submitted Sensitive Information'  // Added
                    });
                    break;
                case 'highRisk':
                    roundScore += cardGameConfig.scoring.highRisk;
                    window.ScenarioDataCollector?.recordScenarioRisk(3, 'submitted_high_risk_info', 'high', {
                        card: card.name,
                        scoreImpact: cardGameConfig.scoring.highRisk,
                        type: 'Submitted High-Risk Information'
                    });
                    break;
            }
        });

        // Time bonus (simplified)
        if (roundTime < 30000) { // Less than 30 seconds
            roundScore += cardGameConfig.scoring.timeBonus;
        }

        return Math.max(0, roundScore);
    }

    function submitRoundCards() {
        const currentRound = cardGameConfig.rounds.find(r => r.id === state.caseState.cardGame.currentRound);
        const submittedCards = [...state.caseState.cardGame.submittedCards];

        if (submittedCards.length === 0) {
            showGameMessage('Please select at least one card to submit!', 'warning');
            return;
        }

        if (submittedCards.length > currentRound.maxSubmissions) {
            showGameMessage(`This round can only submit up to ${currentRound.maxSubmissions} cards!`, 'warning');
            return;
        }

        // Calculate round time
        const roundStartTime = state.caseState.cardGame.roundStartTime || Date.now();
        const roundTime = Date.now() - roundStartTime;

        // Calculate score
        const roundScore = calculateRoundScore(submittedCards, roundTime);

        // Update game state
        state.caseState.cardGame.score += roundScore;
        state.caseState.cardGame.roundHistory.push({
            round: state.caseState.cardGame.currentRound,
            submittedCards: submittedCards,
            score: roundScore,
            time: roundTime
        });

        // Record to data collector
        if (window.ScenarioDataCollector) {
            window.ScenarioDataCollector.recordScenarioAction(3, 'round_submitted', {
                round: state.caseState.cardGame.currentRound,
                cards: submittedCards.map(c => c.name),
                score: roundScore,
                totalScore: state.caseState.cardGame.score
            });
        }

        // Show website response
        showWebsiteResponse(currentRound, submittedCards, roundScore);

        // Store round start time for next round
        state.caseState.cardGame.roundStartTime = Date.now();
    }

    function showWebsiteResponse(round, submittedCards, roundScore) {
        const responseType = roundScore >= 20 ? 'success' : roundScore >= 10 ? 'warning' : 'danger';
        const responseIcon = responseType === 'success' ? '✅' : responseType === 'warning' ? '⚠️' : '🚨';
        const responseTitle = responseType === 'success' ? 'Verification Successful' : responseType === 'warning' ? 'Information Review' : 'Security Alert';

        const appDetail = document.getElementById('app-detail');
        if (!appDetail) return;

        // Insert response before the cards section
        const existingContent = appDetail.innerHTML;
        const cardsSectionIndex = existingContent.indexOf('<div class="cards-section"');
        if (cardsSectionIndex !== -1) {
            appDetail.innerHTML = existingContent.substring(0, cardsSectionIndex) +
                `
                <div class="website-response ${responseType}" style="margin: 8px; padding: 12px;">
                    <div class="response-header" style="margin-bottom: 8px;">
                        <span class="response-icon" style="font-size: 20px;">${responseIcon}</span>
                        <h3 style="font-size: 14px; margin: 0;">${responseTitle}</h3>
                    </div>
                    <div class="response-content" style="font-size: 12px;">
                        <p>Your submission has been processed. Round score: ${roundScore} points.</p>
                        ${submittedCards.map(card => `<p><strong>${card.icon} ${card.name}:</strong> ${card.desc}</p>`).join('')}
                    </div>
                </div>
                ` + existingContent.substring(cardsSectionIndex);
        }

        // Show feedback popup after a short delay
        setTimeout(() => {
            showRoundFeedback(round.id, submittedCards, roundScore);
        }, 1500);
    }

    function showRoundFeedback(round, submittedCards, score) {
        const feedback = generateRoundFeedback(round, submittedCards, score);
        const feedbackType = score >= 20 ? 'success' : score >= 10 ? 'warning' : 'danger';

        const feedbackOverlay = document.createElement('div');
        feedbackOverlay.className = 'feedback-overlay';
        feedbackOverlay.innerHTML = `
            <div class="feedback-modal">
                <div class="feedback-header">
                    <h3 style="font-size: 16px;">Round ${round} Feedback</h3>
                </div>
                <div class="feedback-body">
                    <div class="score-display" style="padding: 12px; margin-bottom: 12px;">
                        <span class="score-label" style="font-size: 12px;">Round Score</span>
                        <span class="score-value" style="font-size: 24px;">${score} pts</span>
                    </div>
                    <div class="cards-display">
                        <strong style="font-size: 12px;">Submitted Cards:</strong>
                        <div class="submitted-cards-list" style="margin-top: 6px;">
                            ${submittedCards.map(card => `
                                <span class="submitted-card-tag card-${card.type}" style="padding: 2px 6px; font-size: 10px;">
                                    ${card.icon} ${card.name}
                                </span>
                            `).join('')}
                        </div>
                    </div>
                    <div class="feedback-content" style="padding: 8px; font-size: 12px;">
                        ${feedback}
                    </div>
                </div>
                <div class="feedback-footer">
                    <button class="continue-btn" onclick="window.closeFeedbackAndContinue()" style="padding: 12px; min-height: 44px; font-size: 14px;">
                        ${round < cardGameConfig.rounds.length ? '➡️ Continue to Next Round' : '🏁 View Final Results'}
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(feedbackOverlay);

        // Store continue callback
        window.closeFeedbackAndContinue = function() {
            feedbackOverlay.remove();
            advanceToNextRound();
        };
    }

    function generateRoundFeedback(round, submittedCards, score) {
        const highRiskCards = submittedCards.filter(card => card.type === 'highRisk');
        const sensitiveCards = submittedCards.filter(card => card.type === 'sensitive');

        if (highRiskCards.length > 0) {
            return `<span style="color: black;">⚠️ You submitted high-risk information! In real scenarios, this may lead to serious personal information leakage. Please be cautious with ID cards, bank cards, passwords, and other sensitive information.</span>`;
        } else if (sensitiveCards.length > 0 && score < 15) {
            return `<span style="color: black;">🔍 You submitted some sensitive information. In reward claim scenarios, phone numbers and addresses are usually not required. Please consider if it is really necessary.</span>`;
        } else if (score >= 20) {
            return `<span style="color: black;">✅ Excellent choice! You only provided necessary basic information and effectively protected your personal privacy.</span>`;
        } else {
            return `<span style="color: black;">👍 Reasonable information selection. Continue learning how to balance convenience and security in different scenarios.</span>`;
        }
    }

    function advanceToNextRound() {
        state.caseState.cardGame.currentRound++;

        if (state.caseState.cardGame.currentRound > cardGameConfig.rounds.length) {
            completeCardGame();
        } else {
            // Clear previous round submission records
            state.caseState.cardGame.submittedCards = [];
            // Re-render game interface
            renderCardGame();

            // Show new round prompt
            showGameMessage(`Round ${state.caseState.cardGame.currentRound} starts!`, 'info');
        }
    }

    function completeCardGame() {
        const totalScore = state.caseState.cardGame.score;
        const maxScore = 100; // Assume full score is 100
        const percentage = Math.min(100, Math.round((totalScore / maxScore) * 100));

        showCardGameResults(totalScore, percentage);
    }

    function showCardGameResults(totalScore, percentage) {
        const appDetail = document.getElementById('app-detail');
        if (!appDetail) return;

        // 先清空 app-detail（可选，显示加载）
        appDetail.innerHTML = '<div style="text-align: center; padding: 50px; font-size: 16px;">Loading results...</div>';

        // 创建模态（全屏，append 到 body，避免剪裁）
        const resultsOverlay = document.createElement('div');
        resultsOverlay.className = 'feedback-overlay results-overlay';  // 复用样式
        resultsOverlay.innerHTML = `
            <div class="feedback-modal" style="max-height: 95vh; width: 95%; padding: 0;">
                <div class="app-navbar" style="border-bottom: 1px solid #e5e5e5;">
                    <button class="back-btn" onclick="this.closest('.feedback-overlay').remove(); window.goHome()" style="padding: 12px; min-height: 44px; font-size: 16px;">←</button>
                    <h2 style="font-size: 16px;">Game Completed</h2>
                </div>
                <div class="app-content" style="overflow-y: auto; height: calc(100% - 60px); padding: 8px; display: flex; flex-direction: column;">
                    <!-- 原内容，保持不变 -->
                    <div style="flex: 1; overflow-y: auto; padding-bottom: 20px;">
                        <!-- 分数显示 -->
                        <div class="card" style="background: ${percentage >= 80 ? '#e8f5e8' : percentage >= 60 ? '#fff3cd' : '#ffe5e5'};
                            border: 2px solid ${percentage >= 80 ? '#4CAF50' : percentage >= 60 ? '#ff9800' : '#ff6b6b'}; padding: 12px; margin-bottom: 8px;">
                            <h3 style="color: ${percentage >= 80 ? '#4CAF50' : percentage >= 60 ? '#ff9800' : '#ff6b6b'}; font-size: 14px;">
                                ${percentage >= 80 ? '🎉' : percentage >= 60 ? '👍' : '💡'} Game Completed!
                            </h3>
                            <p style="font-size: 12px;"><strong>Final Score:</strong> $$ {totalScore} points ( $${percentage}%)</p>
                        </div>

                        <!-- 胜利条件 -->
                        <div class="card" style="padding: 12px; margin-bottom: 8px;">
                            <h3 style="font-size: 14px;">🏆 Victory Conditions</h3>
                            <div class="victory-conditions" style="line-height: 1.4; font-size: 12px;">
                                <p>✅ Complete all 3 rounds</p>
                                <p>✅ Get the highest possible score</p>
                                <div class="score-levels" style="margin-top: 6px; padding-left: 12px;">
                                    <p style="margin: 4px 0; font-size: 11px;"><span style="color: #4CAF50;">Excellent:</span> 80+ points</p>
                                    <p style="margin: 4px 0; font-size: 11px;"><span style="color: #ff9800;">Good:</span> 60-79 points</p>
                                    <p style="margin: 4px 0; font-size: 11px;"><span style="color: #f44336;">Needs Improvement:</span> Below 60 points</p>
                                </div>
                            </div>
                        </div>

                        <!-- 你的表现 -->
                        <div class="card" style="padding: 12px; margin-bottom: 8px;">
                            <h3 style="font-size: 14px;">📊 Your Performance</h3>
                            ${state.caseState.cardGame.roundHistory.map(round => `
                                <div style="border-left: 4px solid #667eea; padding-left: 8px; margin-bottom: 6px; font-size: 11px;">
                                    <p><strong>Round ${round.round}:</strong> ${round.submittedCards.map(c => c.name).join(', ')}</p>
                                    <p style="font-size: 10px; color: #666; margin: 0;">Score: ${round.score} points</p>
                                </div>
                            `).join('')}
                        </div>

                        <!-- 学习要点 -->
                        <div class="card" style="background: #e3f2fd; padding: 12px; margin-bottom: 8px;">
                            <h3 style="font-size: 14px;">🎯 Key Learning Points</h3>
                            <ul style="font-size: 11px; color: #666; line-height: 1.4; padding-left: 12px; margin: 0;">
                                <li><strong>Basic information is relatively safe:</strong> Name, email, etc., can be provided when necessary</li>
                                <li><strong>Sensitive information requires caution:</strong> Phone, address, etc., only provide when absolutely necessary</li>
                                <li><strong>High-risk information must be protected:</strong> ID card, bank card, password, etc., should never be provided easily</li>
                                <li><strong>Verify website authenticity:</strong> Confirm the legitimacy of the website before providing any information</li>
                                <li><strong>Minimization principle:</strong> Only provide the minimum information required to complete the task</li>
                            </ul>
                        </div>
                    </div>

                    <!-- 按钮固定在底部 -->
                    <div style="flex-shrink: 0; padding: 12px 8px; border-top: 1px solid #f0f0f0; background: white;">
                        <button class="action-btn" onclick="this.closest('.feedback-overlay').remove(); window.completeScenario3()" style="padding: 12px; min-height: 44px; font-size: 14px; background: #4CAF50; margin-bottom: 8px;">
                            ✅ Complete Learning
                        </button>
                        <button class="action-btn" onclick="this.closest('.feedback-overlay').remove(); window.startCardGame('retry')" style="padding: 12px; min-height: 44px; font-size: 14px; background: #2196f3;">
                            🔄 Play Again
                        </button>
                    </div>
                </div>
            </div>
        `;

        // Append 到 body（全屏显示）
        document.body.appendChild(resultsOverlay);

        // 点击背景关闭（可选）
        resultsOverlay.addEventListener('click', (e) => {
            if (e.target === resultsOverlay) {
                resultsOverlay.remove();
                window.goHome();  // 返回首页
            }
        });
    }

    function showGameMessage(message, type = 'info') {
        console.log(`🎮 ${type}: ${message}`);
    }



    // Direct start function - card game version
    function startRewardScenarioDirect() {
        console.log('✅ Direct start Scenario 3 card game');
        window.showRewardStoryIntro();
    }

    // Start function after story introduction - card game version
    function startRewardScenarioAfterIntro() {
        console.log('✅ User started reward card game through story introduction');
        window.showRewardCardGameIntro();
    }

    function startRewardScenario() {
        console.log('✅ User started reward card game by clicking link');
        window.showRewardStoryIntro();
    }

    // Debug function
    function debugCardGame() {
        console.log('🎮 Card game debug information:');
        console.log('- Current round:', state.caseState.cardGame.currentRound);
        console.log('- Total rounds:', state.caseState.cardGame.totalRounds);
        console.log('- Current score:', state.caseState.cardGame.score);
        console.log('- Submitted cards:', state.caseState.cardGame.submittedCards);
        console.log('- Round history:', state.caseState.cardGame.roundHistory);

        if (state.caseState.cardGame.currentRound > cardGameConfig.rounds.length) {
            console.log('✅ Game should have ended');
            completeCardGame();
        } else {
            console.log('➡️ Should advance to next round');
            advanceToNextRound();
        }
    }

    // Now safely mount to window object
    window.showRewardStoryIntro = showRewardStoryIntro;
    window.showRewardCardGameIntro = showRewardCardGameIntro;
    window.showSafetyTip = showSafetyTip;
    window.startRewardScenario = startRewardScenario;
    window.startRewardScenarioDirect = startRewardScenarioDirect;
    window.startRewardScenarioAfterIntro = startRewardScenarioAfterIntro;
    window.startCardGame = startCardGame;
    window.handleCardClick = handleCardClick;
    window.removeCardFromSubmission = removeCardFromSubmission;
    window.clearSubmittedCards = clearSubmittedCards;
    window.submitRoundCards = submitRoundCards;
    window.advanceToNextRound = advanceToNextRound;
    window.completeScenario3 = completeScenario3;
    window.debugCardGame = debugCardGame;

    // Inject CSS styles
    const cardGameStyles = `
        .action-btn {
            background: linear-gradient(135deg, #00c853 0%, #00a850 100%);
            color: white;
            border: none;
            border-radius: 6px;
            padding: 12px;
            font-size: 14px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            width: 100%;
            margin-top: 8px;
            min-height: 44px;
        }

        .action-btn:hover {
            transform: translateY(-1px);
            box-shadow: 0 4px 12px rgba(0, 200, 83, 0.3);
        }

        /* Reward story styles */
        .reward-story-card {
            background: white;
            border-radius: 12px;
            padding: 20px 16px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
            max-width: 100%;
            width: 100%;
            text-align: center;
        }

        .reward-icon {
            font-size: 40px;
            margin-bottom: 12px;
        }

        .reward-amount-large {
            font-size: 32px;
            font-weight: bold;
            color: #00c853;
            margin: 12px 0;
            text-shadow: 1px 1px 2px rgba(0, 200, 83, 0.3);
        }

        .reward-type {
            font-size: 14px;
            color: #00a850;
            font-weight: 600;
            margin-bottom: 16px;
        }

        .reward-message {
            background: #f8f9fa;
            border-radius: 8px;
            padding: 12px;
            margin: 12px 0;
        }

        .reward-message p {
            margin: 4px 0;
            font-size: 12px;
            color: #555;
        }

        .reward-instructions {
            background: #e3f2fd;
            border-radius: 8px;
            padding: 12px;
            margin: 12px 0;
        }

        .reward-instructions h4 {
            color: #1976d2;
            margin-bottom: 6px;
            font-size: 14px;
        }

        .reward-btn {
            background: linear-gradient(135deg, #00c853 0%, #00a850 100%) !important;
            color: white;
            font-size: 14px;
            font-weight: bold;
            padding: 12px;
            border-radius: 30px;
            margin-top: 12px;
            min-height: 44px;
        }

        /* Risk level card styles */
        .risk-level-card {
            border-radius: 6px;
            padding: 8px;
            margin-bottom: 8px;
            border-left: 3px solid;
        }

        .risk-level-card.basic {
            background: #e8f5e8;
            border-left-color: #4CAF50;
        }

        .risk-level-card.sensitive {
            background: #fff3cd;
            border-left-color: #ff9800;
        }

        .risk-level-card.high-risk {
            background: #ffe5e5;
            border-left-color: #f44336;
        }

        .time-bonus-card {
            background: #e3f2fd;
            border-radius: 6px;
            padding: 8px;
            margin-bottom: 8px;
            border-left: 3px solid #2196f3;
        }

        .risk-header {
            display: flex;
            align-items: center;
            gap: 6px;
            margin-bottom: 6px;
        }

        .risk-indicator {
            font-size: 16px;
        }

        .risk-title {
            font-weight: bold;
            font-size: 14px;
        }

        .risk-content p {
            margin: 4px 0;
            font-size: 11px;
            line-height: 1.3;
        }

        /* Safety tip card styles */
        .safety-tip-card {
            background: white;
            border-radius: 8px;
            padding: 16px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
            max-width: 100%;
            width: 100%;
        }

        .safety-icon {
            font-size: 32px;
            margin-bottom: 12px;
        }

        /* Victory conditions styles */
        .victory-conditions {
            line-height: 1.4;
        }

        .score-levels {
            margin-top: 6px;
            padding-left: 12px;
        }

        .score-levels p {
            margin: 4px 0;
            font-size: 11px;
        }

        /* Card game specific styles */
        .card-game-website {
            background: white;
            margin: 8px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
            overflow: hidden;
        }

        .website-header {
            background: linear-gradient(135deg, #00c853 0%, #00a850 100%);
            color: white;
            padding: 12px 8px;
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .website-icon {
            width: 32px;
            height: 32px;
            background: white;
            border-radius: 6px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 16px;
            color: #00c853;
        }

        .website-content {
            padding: 12px;
        }

        .reward-banner {
            background: linear-gradient(135deg, #fff3cd 0%, #ffeaa7 100%);
            border: 1px dashed #fdcb6e;
            border-radius: 6px;
            padding: 12px;
            text-align: center;
            margin-bottom: 12px;
        }

        .reward-amount {
            font-size: 24px;
            font-weight: bold;
            color: #00c853;
            margin: 6px 0;
        }

        .form-area {
            background: #f8f9fa;
            border-radius: 6px;
            padding: 12px;
        }

        .submit-area {
            background: rgba(255, 255, 255, 0.8);
            border: 2px dashed #00c853;
            border-radius: 6px;
            padding: 8px;
            min-height: 50px;
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
            align-items: center;
        }

        .submit-placeholder {
            color: #00c853;
            font-size: 12px;
            opacity: 0.7;
            text-align: center;
            width: 100%;
        }

        .submit-area.drag-over {
            background: rgba(0, 200, 83, 0.1);
            border-color: #00a850;
        }

        .cards-section {
            background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
            padding: 8px;
            border-top: 1px solid #e0e0e0;
        }

        .section-title {
            font-size: 14px;
            font-weight: bold;
            color: #2d3436;
            margin-bottom: 6px;
            text-align: center;
        }

        .cards-container {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
            gap: 6px;
            max-height: 150px;
            overflow-y: auto;
            padding: 4px;
        }

        .info-card {
            background: white;
            border-radius: 6px;
            padding: 8px;
            text-align: center;
            cursor: pointer;
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
            transition: all 0.3s ease;
            border: 2px solid transparent;
            position: relative;
        }

        .info-card:hover {
            transform: translateY(-1px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }

        .info-card:active {
            transform: scale(0.98);
        }

        .card-icon {
            font-size: 16px;
            margin-bottom: 4px;
        }

        .card-name {
            font-size: 11px;
            font-weight: 600;
            color: #2d3436;
            margin-bottom: 2px;
        }

        .card-desc {
            font-size: 9px;
            color: #636e72;
            opacity: 0.7;
            margin-bottom: 2px;
        }

        .card-risk {
            font-size: 8px;
            color: #999;
            font-weight: 500;
        }

        /* Card type colors */
        .card-basic {
            border-color: #00c853;
        }

        .card-basic .card-icon {
            color: #00c853;
        }

        .card-sensitive {
            border-color: #ff9800;
        }

        .card-sensitive .card-icon {
            color: #ff9800;
        }

        .card-highRisk {
            border-color: #f44336;
        }

        .card-highRisk .card-icon {
            color: #f44336;
        }

        .submitted-card {
            background: white;
            border-radius: 4px;
            padding: 4px 8px;
            font-size: 10px;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
            display: flex;
            align-items: center;
            gap: 4px;
            animation: slideIn 0.3s ease;
        }

        .submitted-card.card-basic {
            border-left: 2px solid #00c853;
        }

        .submitted-card.card-sensitive {
            border-left: 2px solid #ff9800;
        }

        .submitted-card.card-highRisk {
            border-left: 2px solid #f44336;
        }

        .remove-btn {
            background: none;
            border: none;
            color: #999;
            cursor: pointer;
            font-size: 12px;
            padding: 0;
            width: 14px;
            height: 14px;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .remove-btn:hover {
            color: #f44336;
        }

        .submit-btn, .clear-btn {
            background: linear-gradient(135deg, #00c853 0%, #00a850 100%);
            color: white;
            border: none;
            border-radius: 6px;
            padding: 12px;
            font-size: 12px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s ease;
            min-height: 44px;
        }

        .clear-btn {
            background: #6c757d;
        }

        .submit-btn:hover, .clear-btn:hover {
            transform: translateY(-1px);
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
        }

        .game-status {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 8px 12px;
            background: white;
            border-top: 1px solid #e0e0e0;
            font-size: 12px;
            color: #666;
        }

        .round-feedback {
            padding: 8px;
        }

        .feedback-card {
            background: white;
            border-radius: 6px;
            padding: 8px;
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
            border-left: 3px solid;
        }

        .feedback-card.success {
            border-left-color: #4CAF50;
            background: #e8f5e8;
        }

        .feedback-card.warning {
            border-left-color: #ff9800;
            background: #fff3cd;
        }

        .feedback-card.danger {
            border-left-color: #f44336;
            background: #ffe5e5;
        }

        .feedback-message {
            font-size: 12px;
            color: #666;
            line-height: 1.4;
            margin-top: 4px;
        }

        @keyframes slideIn {
            from {
                opacity: 0;
                transform: scale(0.8);
            }
            to {
                opacity: 1;
                transform: scale(1);
            }
        }

        .info-card.dragging {
            opacity: 0.5;
            transform: scale(0.9);
        }

        /* Website response styles */
        .website-response {
            background: white;
            border-radius: 6px;
            padding: 12px;
            margin: 8px 0;
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
            animation: slideInUp 0.5s ease;
        }

        .website-response.success {
            border-left: 3px solid #4CAF50;
            background: linear-gradient(135deg, #e8f5e8 0%, #ffffff 100%);
        }

        .website-response.warning {
            border-left: 3px solid #ff9800;
            background: linear-gradient(135deg, #fff3cd 0%, #ffffff 100%);
        }

        .website-response.danger {
            border-left: 3px solid #f44336;
            background: linear-gradient(135deg, #ffe5e5 0%, #ffffff 100%);
        }

        .response-header {
            display: flex;
            align-items: center;
            gap: 8px;
            margin-bottom: 6px;
        }

        .response-icon {
            font-size: 20px;
        }

        .response-header h3 {
            margin: 0;
            color: #2d3436;
            font-size: 14px;
        }

        .response-content p {
            margin: 0 0 6px 0;
            color: #666;
            line-height: 1.4;
            font-size: 12px;
        }

        .warning-message, .info-message, .success-message {
            padding: 8px;
            border-radius: 6px;
            font-size: 11px;
            line-height: 1.3;
        }

        .warning-message {
            background: #fff3cd;
            border: 1px solid #ffd54f;
            color: #856404;
        }

        .info-message {
            background: #e3f2fd;
            border: 1px solid #90caf9;
            color: #1565c0;
        }

        .success-message {
            background: #e8f5e8;
            border: 1px solid #a5d6a7;
            color: #2e7d32;
        }

        /* Feedback popup styles */
        .feedback-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.7);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            animation: fadeIn 0.3s ease;
        }

        .feedback-modal {
            background: white;
            border-radius: 8px;
            padding: 12px;
            max-width: 320px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            animation: slideInUp 0.4s ease;
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
        }

        .feedback-header {
            text-align: center;
            margin-bottom: 12px;
            padding-bottom: 8px;
            border-bottom: 1px solid #f0f0f0;
        }

        .feedback-header h3 {
            margin: 0;
            color: #2d3436;
            font-size: 16px;
        }

        .feedback-body {
            margin-bottom: 12px;
        }

        .score-display {
            text-align: center;
            margin-bottom: 12px;
            padding: 8px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border-radius: 6px;
            color: white;
        }

        .score-label {
            display: block;
            font-size: 12px;
            opacity: 0.9;
            margin-bottom: 2px;
        }

        .score-value {
            display: block;
            font-size: 24px;
            font-weight: bold;
        }

        .cards-display {
            margin-bottom: 12px;
        }

        .cards-display strong {
            display: block;
            margin-bottom: 4px;
            color: #666;
            font-size: 12px;
        }

        .submitted-cards-list {
            display: flex;
            flex-wrap: wrap;
            gap: 4px;
        }

        .submitted-card-tag {
            padding: 2px 6px;
            border-radius: 4px;
            font-size: 10px;
            font-weight: 500;
        }

        .submitted-card-tag.card-basic {
            background: #e8f5e8;
            color: #2e7d32;
            border: 1px solid #a5d6a7;
        }

        .submitted-card-tag.card-sensitive {
            background: #fff3cd;
            color: #856404;
            border: 1px solid #ffd54f;
        }

        .submitted-card-tag.card-highRisk {
            background: #ffe5e5;
            color: #c62828;
            border: 1px solid #ff6b6b;
        }

        .feedback-content {
            background: #f8f9fa;
            border-radius: 6px;
            padding: 8px;
            font-size: 12px;
            line-height: 1.4;
        }

        .feedback-footer {
            text-align: center;
        }

        .continue-btn {
            background: linear-gradient(135deg, #00c853 0%, #00a850 100%);
            color: white;
            border: none;
            border-radius: 6px;
            padding: 12px;
            font-size: 14px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            width: 100%;
            min-height: 44px;
        }

        .continue-btn:hover {
            transform: translateY(-1px);
            box-shadow: 0 4px 12px rgba(0, 200, 83, 0.3);
        }

        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        @keyframes slideInUp {
            from {
                opacity: 0;
                transform: translateY(20px) scale(0.95);
            }
            to {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
        }

        /* Button states */
        .submit-btn:disabled {
            opacity: 0.6;
            cursor: not-allowed;
            transform: none !important;
        }

        /* Card selection states */
        .card-selected {
            border: 2px solid #667eea !important;
            background: #f0f4ff !important;
        }
        @media (max-width: 480px) {
            .feedback-overlay.results-overlay .feedback-modal {
                margin: 10px !important;
                border-radius: 12px !important;
            }
            .feedback-overlay.results-overlay .app-content {
                height: calc(100vh - 100px) !important;
            }
        }
        /* 全局：允许模态溢出 */
        .phone-frame .feedback-overlay {
            position: fixed !important;  /* 强制脱离容器 */
        }
    `;

    // Correctly inject styles
    if (!document.querySelector('#scenario3-styles')) {
        const styleElement = document.createElement('style');
        styleElement.id = 'scenario3-styles';
        styleElement.textContent = cardGameStyles;
        document.head.appendChild(styleElement);
    }

    console.log('🎁 Scenario 3 card game script loaded successfully');
    console.log('🔍 Available functions:', {
        showRewardStoryIntro: typeof window.showRewardStoryIntro,
        showRewardCardGameIntro: typeof window.showRewardCardGameIntro,
        showSafetyTip: typeof window.showSafetyTip
    });

    // Delayed check for auto-start
    setTimeout(() => {
        if (window.autoStartScenario === 3) {
            console.log('🚀 Auto-starting Scenario 3 from story intro');
            window.showRewardStoryIntro();
        }
    }, 500);
})();