// data-collector.js - Dedicated to collecting scenario data and transmitting to test-ai
(function() {
    console.log('📊 Scenario Data Collector initialized');

    const DataCollector = {
        // Storage keys
        STORAGE_KEYS: {
            ALL_SCENARIO_DATA: 'phishing_simulation_data',
            CASE1_DATA: 'case1_behavior_data',
            CASE2_DATA: 'case2_behavior_data',
            CASE3_DATA: 'case3_behavior_data',
            USER_PROFILE: 'user_security_profile'
        },

        recordScenarioResult: function(caseId, score, maxScore, details) {
            console.log('🔍 DataCollector.recordScenarioResult called');
            console.log('🔍 Details parameter:', details);
            console.log('🔍 userAnswers in details:', details.userAnswers);

            const existingData = this.getScenarioData(caseId);
            const hasExistingCompletion = existingData.some(item =>
                item.actionType === 'scenario_completed'
            );

            // ✅ 修复：确保 userAnswers 是数组格式
            let processedDetails = { ...details };

            // 如果 userAnswers 是对象，转换为数组
            if (processedDetails.userAnswers && typeof processedDetails.userAnswers === 'object' && !Array.isArray(processedDetails.userAnswers)) {
                console.log('🔄 Converting userAnswers from object to array');
                processedDetails.userAnswers = Object.values(processedDetails.userAnswers).filter(item =>
                    item && typeof item === 'object'
                );
            }

            // 如果 userAnswers 不存在但有答题数据，创建标准格式
            if (!processedDetails.userAnswers && processedDetails.quizResults) {
                console.log('🔄 Creating userAnswers from quizResults');
                processedDetails.userAnswers = processedDetails.quizResults.map((result, index) => ({
                    questionId: index + 1,
                    questionText: result.question || `Question ${index + 1}`,
                    selected: result.userAnswer || 0,
                    correctAnswer: result.correctAnswer || 1,
                    isCorrect: result.isCorrect || false,
                    userAnswer: result.userAnswerText || `Answer ${result.userAnswer || 0}`
                }));
            }

            if (hasExistingCompletion) {
                console.log(`🔄 Scenario ${caseId} already completed, recording as retry`);
                return this.recordScenarioAction(caseId, 'scenario_retry', {
                    score: score,
                    maxScore: maxScore,
                    passed: score >= (maxScore * 0.6),
                    timestamp: new Date().toISOString(),
                    details: processedDetails,
                    isRetry: true
                });
            } else {
                const result = {
                    case: `scenario_${caseId}`,
                    score: score,
                    maxScore: maxScore,
                    passed: score >= (maxScore * 0.6),
                    timestamp: new Date().toISOString(),
                    details: processedDetails
                };

                this.recordScenarioAction(caseId, 'scenario_completed', result);
                this.updateUserProfile(caseId, score, maxScore);

                console.log(`🎯 Scenario ${caseId} completed: ${score}/${maxScore}`);
                console.log('📊 Processed details:', processedDetails);
                return result;
            }
        },

        // 专门记录 Scenario 3 的数据
        recordScenario3Data: function(score, submittedCards, roundHistory, riskBehaviors = []) {
            console.log('🎯 Recording Scenario 3 data');

            const details = {
                score: score,
                passed: score >= 60,
                submittedCards: submittedCards || [],
                roundHistory: roundHistory || [],
                timestamp: new Date().toISOString()
            };

            const completionRecord = this.recordScenarioResult(3, score, 100, details);

            if (riskBehaviors && riskBehaviors.length > 0) {
                riskBehaviors.forEach(behavior => {
                    this.recordScenarioRisk(3, behavior.type, behavior.riskLevel, {
                        card: behavior.cardName,
                        scoreImpact: behavior.scoreImpact || -15,
                        description: behavior.description
                    });
                });
            }

            return completionRecord;
        },

        // 专门记录 Scenario 1 的数据
        recordScenario1Data: function(score, userAnswers, riskBehaviors = []) {
            console.log('🎯 Recording Scenario 1 data');

            const details = {
                score: score,
                passed: score >= 60,
                userAnswers: userAnswers || [],
                timestamp: new Date().toISOString()
            };

            const completionRecord = this.recordScenarioResult(1, score, 100, details);

            if (riskBehaviors && riskBehaviors.length > 0) {
                riskBehaviors.forEach(behavior => {
                    this.recordScenarioRisk(1, behavior.type, behavior.riskLevel, {
                        behaviorType: behavior.behaviorType,
                        scoreImpact: behavior.scoreImpact || -10,
                        description: behavior.description
                    });
                });
            }

            return completionRecord;
        },

        verifyDataSaved: function(storageKey, expectedRecord) {
            try {
                const savedData = JSON.parse(localStorage.getItem(storageKey) || '[]');
                if (savedData.length === 0) return false;

                const latestRecord = savedData[savedData.length - 1];
                return latestRecord && latestRecord.case === expectedRecord.case;
            } catch (error) {
                console.error('Data verification error:', error);
                return false;
            }
        },

        saveToStorageWithVerification: function(storageKey, record) {
            const success = this.saveToStorage(storageKey, record);
            if (success) {
                const verified = this.verifyDataSaved(storageKey, record);
                console.log(`📊 Data ${verified ? 'successfully' : 'failed to'} save to ${storageKey}`);
                return verified;
            }
            return false;
        },

        recordScenarioAction: function(caseId, actionType, details) {
            const timestamp = new Date().toISOString();
            const sessionId = this.getCurrentSessionId();

            let standardizedCase;
            if (typeof caseId === 'number') {
                standardizedCase = `scenario_${caseId}`;
            } else if (typeof caseId === 'string' && !isNaN(caseId)) {
                standardizedCase = `scenario_${caseId}`;
            } else if (typeof caseId === 'string' && caseId.startsWith('case')) {
                const caseNum = caseId.replace('case', '');
                standardizedCase = `scenario_${caseNum}`;
            } else if (typeof caseId === 'string' && caseId.startsWith('scenario_')) {
                standardizedCase = caseId;
            } else {
                console.warn(`Unexpected caseId: ${caseId}, using fallback`);
                standardizedCase = `scenario_${caseId || 'unknown'}`;
            }

            const record = {
                sessionId: sessionId,
                case: standardizedCase,
                actionType: actionType,
                timestamp: timestamp,
                details: details,
                userAgent: navigator.userAgent,
                screenResolution: `${screen.width}x${screen.height}`
            };

            console.log(`📝 Scenario ${caseId} recorded:`, actionType, details);

            this.saveToStorage(this.STORAGE_KEYS.ALL_SCENARIO_DATA, record);

            const caseNum = parseInt(standardizedCase.replace('scenario_', '')) || parseInt(caseId) || 1;
            this.saveToCaseStorage(caseNum, record);
            return record;
        },

        recordScenarioRisk: function(caseId, behaviorType, riskLevel, details) {
            const riskRecord = {
                case: `scenario_${caseId}`,
                behaviorType: behaviorType,
                riskLevel: riskLevel,
                timestamp: new Date().toISOString(),
                details: details
            };

            this.recordScenarioAction(caseId, 'risk_behavior', riskRecord);

            console.log(`⚠️ Scenario ${caseId} risk: ${behaviorType} (${riskLevel})`);

            return riskRecord;
        },

        saveToStorage: function(storageKey, record) {
            try {
                let existingData = JSON.parse(localStorage.getItem(storageKey) || '[]');
                existingData.push(record);

                if (existingData.length > 1000) {
                    existingData = existingData.slice(-500);
                }

                localStorage.setItem(storageKey, JSON.stringify(existingData));
                return true;
            } catch (error) {
                console.error('Storage error:', error);
                return false;
            }
        },

        saveToCaseStorage: function(caseId, record) {
            let caseKey;
            if (typeof caseId === 'number') {
                caseKey = `case${caseId}_behavior_data`;
            } else if (typeof caseId === 'string' && caseId.startsWith('scenario_')) {
                const caseNum = caseId.replace('scenario_', '');
                caseKey = `case${caseNum}_behavior_data`;
            } else if (typeof caseId === 'string' && caseId.startsWith('case')) {
                const caseNum = caseId.replace('case', '');
                caseKey = `case${caseNum}_behavior_data`;
            } else {
                console.warn(`Unexpected caseId format: ${caseId}, using fallback key`);
                caseKey = `case${caseId}_behavior_data`;
            }

            console.log(`💾 Saving to case storage: ${caseKey}`, record);
            this.saveToStorage(caseKey, record);
        },

        getCurrentSessionId: function() {
            let sessionId = sessionStorage.getItem('scenario_training_session');
            if (!sessionId) {
                sessionId = 'scenario_session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
                sessionStorage.setItem('scenario_training_session', sessionId);
            }
            return sessionId;
        },

        updateUserProfile: function(caseId, score, maxScore) {
            let profile = JSON.parse(localStorage.getItem(this.STORAGE_KEYS.USER_PROFILE) || '{}');

            if (!profile.scenarios) profile.scenarios = {};
            if (!profile.stats) profile.stats = {
                totalTests: 0,
                averageScore: 0,
                completedScenarios: [],
                totalRiskBehaviors: 0
            };

            const isNewCompletion = !profile.scenarios[caseId];

            profile.scenarios[caseId] = {
                lastScore: score,
                maxScore: maxScore,
                completionDate: new Date().toISOString(),
                passed: score >= (maxScore * 0.6)
            };

            if (isNewCompletion) {
                profile.stats.totalTests++;
            }

            const allScores = Object.values(profile.scenarios)
                .filter(s => s.lastScore !== undefined)
                .map(s => s.lastScore);
            profile.stats.averageScore = allScores.length > 0 ?
                allScores.reduce((a, b) => a + b, 0) / allScores.length : 0;

            profile.stats.completedScenarios = Object.keys(profile.scenarios);

            const allData = this.getAllScenarioData();
            profile.stats.totalRiskBehaviors = allData.filter(item =>
                item.actionType === 'risk_behavior'
            ).length;

            profile.lastUpdated = new Date().toISOString();

            localStorage.setItem(this.STORAGE_KEYS.USER_PROFILE, JSON.stringify(profile));
        },

        getAllScenarioData: function() {
            try {
                return JSON.parse(localStorage.getItem(this.STORAGE_KEYS.ALL_SCENARIO_DATA) || '[]');
            } catch (error) {
                console.error('Error getting scenario data:', error);
                return [];
            }
        },

        getScenarioData: function(caseId) {
            const caseKey = `${caseId}_behavior_data`;
            try {
                return JSON.parse(localStorage.getItem(caseKey) || '[]');
            } catch (error) {
                console.error(`Error getting scenario ${caseId} data:`, error);
                return [];
            }
        },

        getUserProfile: function() {
            try {
                return JSON.parse(localStorage.getItem(this.STORAGE_KEYS.USER_PROFILE) || '{}');
            } catch (error) {
                console.error('Error getting user profile:', error);
                return {};
            }
        },

        prepareDataForAIAnalysis: function() {
            const allData = this.getAllScenarioData();
            const userProfile = this.getUserProfile();

            if (allData.length === 0) {
                console.warn('No scenario data found for AI analysis');
                return null;
            }

            const analysisData = {
                rawSessions: allData,
                userProfile: userProfile,
                processedData: this.processDataForAnalysis(allData),
                metadata: {
                    exportTime: new Date().toISOString(),
                    dataVersion: '2.0',
                    totalRecords: allData.length,
                    scenariosCompleted: userProfile.stats?.completedScenarios?.length || 0,
                    dataSources: this.getDataSources()
                }
            };

            console.log('📤 Prepared data for AI analysis:', analysisData);
            return analysisData;
        },

        processDataForAnalysis: function(allData) {
            const processed = {
                byScenario: {},
                byActionType: {},
                riskAnalysis: {},
                timeline: []
            };

            allData.forEach(record => {
                const scenario = record.case;
                if (!processed.byScenario[scenario]) {
                    processed.byScenario[scenario] = [];
                }
                processed.byScenario[scenario].push(record);

                const actionType = record.actionType;
                if (!processed.byActionType[actionType]) {
                    processed.byActionType[actionType] = [];
                }
                processed.byActionType[actionType].push(record);

                if (record.actionType === 'risk_behavior') {
                    const riskLevel = record.details.riskLevel;
                    if (!processed.riskAnalysis[riskLevel]) {
                        processed.riskAnalysis[riskLevel] = [];
                    }
                    processed.riskAnalysis[riskLevel].push(record);
                }

                processed.timeline.push({
                    timestamp: record.timestamp,
                    scenario: scenario,
                    action: record.actionType,
                    details: record.details
                });
            });

            processed.timeline.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));

            return processed;
        },

        getDataSources: function() {
            const sources = [];
            const allData = this.getAllScenarioData();

            if (allData.some(item => item.case === 'scenario_1')) sources.push('scenario_1');
            if (allData.some(item => item.case === 'scenario_2')) sources.push('scenario_2');
            if (allData.some(item => item.case === 'scenario_3')) sources.push('scenario_3');

            return sources;
        },

        transferToTestAI: function() {
            const analysisData = this.prepareDataForAIAnalysis();

            if (!analysisData) {
                alert('❌ No scenario training data found, please complete at least one training scenario first!');
                return false;
            }

            sessionStorage.setItem('scenario_analysis_data', JSON.stringify(analysisData));

            console.log('🚀 Data transferred to test-ai:', analysisData);

            this.showTransferStatus();

            setTimeout(() => {
                window.location.href = 'simulation_hub.html';
            }, 1500);

            return true;
        },

        showTransferStatus: function() {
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
                <div style="font-size: 16px; margin-bottom: 10px;">Transferring scenario data to AI analysis...</div>
                <div class="loading" style="display: inline-block; width: 20px; height: 20px; border: 2px solid transparent; border-top: 2px solid white; border-radius: 50%; animation: spin 1s linear infinite;"></div>
                <style>
                    @keyframes spin {
                        0% { transform: rotate(0deg); }
                        100% { transform: rotate(360deg); }
                    }
                </style>
            `;

            document.body.appendChild(statusDiv);

            setTimeout(() => {
                if (statusDiv.parentNode) {
                    statusDiv.parentNode.removeChild(statusDiv);
                }
            }, 3000);
        },

        clearAllScenarioData: function() {
            if (confirm('⚠️ Are you sure you want to clear all scenario training data? This action is irreversible!')) {
                Object.values(this.STORAGE_KEYS).forEach(key => {
                    localStorage.removeItem(key);
                });

                ['case1', 'case2', 'case3'].forEach(caseId => {
                    localStorage.removeItem(`${caseId}_behavior_data`);
                });

                console.log('✅ All scenario data cleared');
                return true;
            }
            return false;
        },

        getScenarioStats: function() {
            const allData = this.getAllScenarioData();
            const userProfile = this.getUserProfile();

            const scenario1Data = this.getScenarioData('case1');
            const scenario2Data = this.getScenarioData('case2');
            const scenario3Data = this.getScenarioData('case3');

            return {
                totalRecords: allData.length,
                scenario1Records: scenario1Data.length,
                scenario2Records: scenario2Data.length,
                scenario3Records: scenario3Data.length,
                userProfile: userProfile,
                lastUpdated: userProfile.lastUpdated || 'Never updated'
            };
        },

        hasScenarioData: function() {
            const allData = this.getAllScenarioData();
            return allData.length > 0;
        }
    };

    // 添加修复版的测试数据创建函数
    window.createFixedTestData = function() {
        console.log('🛠️ 创建修复版的测试数据...');

        const testData = [
            {
                sessionId: 'test_scenario_1',
                case: 'scenario_1',
                actionType: 'scenario_completed',
                timestamp: new Date().toISOString(),
                details: {
                    score: 75,
                    passed: true,
                    userAnswers: [
                        {
                            questionId: 1,
                            questionText: "What anomalies do you notice about the bank logo?",
                            selected: 0,
                            correctAnswer: 0,
                            isCorrect: true,
                            userAnswer: "Logo color differs from official version"
                        },
                        {
                            questionId: 2,
                            questionText: "What anomalies does the browser address bar display?",
                            selected: 1,
                            correctAnswer: 3,
                            isCorrect: false,
                            userAnswer: "Domain contains bank-security-verify.com"
                        },
                        {
                            questionId: 3,
                            questionText: "What issues are there with the page language expression?",
                            selected: 2,
                            correctAnswer: 3,
                            isCorrect: false,
                            userAnswer: "Uses professional terminology incorrectly"
                        }
                    ]
                }
            },
            {
                sessionId: 'test_scenario_1',
                case: 'scenario_1',
                actionType: 'risk_behavior',
                timestamp: new Date().toISOString(),
                details: {
                    behaviorType: 'failed_identification',
                    riskLevel: 'medium',
                    scoreImpact: -10,
                    description: 'Failed to identify some phishing features'
                }
            },
            {
                sessionId: 'test_scenario_2',
                case: 'scenario_2',
                actionType: 'scenario_completed',
                timestamp: new Date().toISOString(),
                details: {
                    score: 85,
                    passed: true,
                    userAnswers: {
                        "1": 0,
                        "2": {"dialog1": 1}
                    }
                }
            },
            {
                sessionId: 'test_scenario_3',
                case: 'scenario_3',
                actionType: 'scenario_completed',
                timestamp: new Date().toISOString(),
                details: {
                    score: 60,
                    passed: false,
                    submittedCards: [
                        {
                            name: "Name",
                            type: "basic",
                            risk: 2,
                            id: "card_1"
                        },
                        {
                            name: "Bank Card Number",
                            type: "highRisk",
                            risk: 9,
                            id: "card_2"
                        },
                        {
                            name: "Email",
                            type: "basic",
                            risk: 1,
                            id: "card_3"
                        }
                    ],
                    roundHistory: [
                        {
                            round: 1,
                            submittedCards: ["Name", "Email"],
                            score: 30
                        },
                        {
                            round: 2,
                            submittedCards: ["Bank Card Number"],
                            score: -20
                        }
                    ]
                }
            },
            {
                sessionId: 'test_scenario_3',
                case: 'scenario_3',
                actionType: 'risk_behavior',
                timestamp: new Date().toISOString(),
                details: {
                    behaviorType: 'submitted_high_risk_info',
                    riskLevel: 'high',
                    scoreImpact: -15,
                    card: "Bank Card Number",
                    description: 'Submitted high-risk banking information'
                }
            }
        ];

        localStorage.setItem('phishing_simulation_data', JSON.stringify(testData));

        console.log('✅ 修复版测试数据创建完成:', testData);

        testData.forEach(record => {
            if (record.case === 'scenario_1') {
                DataCollector.saveToCaseStorage(1, record);
            } else if (record.case === 'scenario_2') {
                DataCollector.saveToCaseStorage(2, record);
            } else if (record.case === 'scenario_3') {
                DataCollector.saveToCaseStorage(3, record);
            }
        });

        alert('✅ 修复版测试数据已创建！现在点击"Load Data"按钮应该能正常加载和分析数据了。');

        if (typeof loadRealData === 'function') {
            loadRealData();
        }
    };

    // Expose to global
    window.ScenarioDataCollector = DataCollector;

    console.log('✅ Scenario Data Collector ready');
})();