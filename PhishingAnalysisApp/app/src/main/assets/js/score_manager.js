// score-manager.js - AI的分数记录系统

class AIDataCollector {
    constructor() {
        this.storageKey = 'phishing_simulation_data';
        this.currentSession = this.createScoreSchema();
        this.fieldTimers = {};
    }

    // 创建标准化的分数数据结构
    createScoreSchema() {
        return {
            // 会话标识
            session_id: `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            timestamp: new Date().toISOString(),
            date: new Date().toLocaleDateString('zh-CN'),
            time: new Date().toLocaleTimeString('zh-CN'),
            
            // 核心指标
            completion_status: 'incomplete',
            total_time_seconds: 0,
            score: 100, // 初始分数100分
            
            // 攻击互动记录
            attack_interactions: [],
            
            // 分步数据
            steps: {
                login: {
                    attempts: 0,
                    success_time: null,
                    error_timestamps: [],
                    input_changes: 0,
                    focus_time_ms: 0
                },
                otp: {
                    attempts: 0,
                    success_time: null,
                    error_timestamps: [],
                    input_changes: 0,
                    focus_time_ms: 0
                }
            },
            
            // 性能指标
            performance_metrics: {
                first_login_attempt_time: Date.now(),
                total_errors: 0,
                hesitation_score: 0
            },
            
            // 环境信息
            environment: {
                user_agent: navigator.userAgent,
                screen_resolution: `${window.screen.width}x${window.screen.height}`,
                language: navigator.language,
                timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
            }
        };
    }

    // 记录攻击互动
    recordAttackInteraction(attackType, scoreImpact) {
        console.log('记录攻击互动:', attackType, '扣分:', scoreImpact);
        
        // 确保attack_interactions数组存在
        if (!this.currentSession.attack_interactions) {
            this.currentSession.attack_interactions = [];
        }
        
        // 确保score字段存在
        if (this.currentSession.score === undefined) {
            this.currentSession.score = 100;
        }
        
        const interaction = {
            type: attackType,
            timestamp: new Date().toISOString(),
            score_impact: scoreImpact,
            detected: false
        };
        
        this.currentSession.attack_interactions.push(interaction);
        
        // 更新分数
        this.currentSession.score += scoreImpact;
        
        console.log('攻击记录成功，当前分数:', this.currentSession.score);
        
        // 立即保存到localStorage
        this.saveSession();
        
        return this.currentSession.score;
    }

    // 保存会话数据
    saveSession() {
        try {
            const allSessions = this.getSessions();
            allSessions.push(this.currentSession);
            
            // 只保留最近100个会话
            const recentSessions = allSessions.slice(-100);
            localStorage.setItem(this.storageKey, JSON.stringify(recentSessions));
            
            console.log('会话数据已保存:', this.currentSession.session_id);
            return this.currentSession;
        } catch (error) {
            console.error('保存会话数据失败:', error);
            return null;
        }
    }

    // 获取所有会话数据
    getSessions() {
        try {
            const data = localStorage.getItem(this.storageKey);
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error('获取会话数据失败:', error);
            return [];
        }
    }

    // 开始新的会话
    startSession() {
        this.currentSession = this.createScoreSchema();
        console.log('新会话开始，ID:', this.currentSession.session_id);
        return this.currentSession;
    }

    // 设置输入行为追踪
    setupInputTracking(fields) {
        if (!fields || fields.length === 0) {
            console.warn('未提供需要追踪的字段信息');
            return;
        }

        fields.forEach(fieldConfig => {
            this.trackFieldBehavior(fieldConfig.id, fieldConfig.stepType);
        });
    }

    // 追踪字段行为
    trackFieldBehavior(fieldId, stepType) {
        const field = document.getElementById(fieldId);
        if (!field) {
            console.warn(`字段 '${fieldId}' 未找到`);
            return;
        }

        let lastValue = '';
        let changeCount = 0;

        // 输入变化计数
        field.addEventListener('input', () => {
            if (field.value !== lastValue) {
                changeCount++;
                if (this.currentSession.steps[stepType]) {
                    this.currentSession.steps[stepType].input_changes = changeCount;
                }
                lastValue = field.value;
            }
        });

        // 焦点时间追踪
        field.addEventListener('focus', () => {
            this.fieldTimers[fieldId] = Date.now();
        });

        field.addEventListener('blur', () => {
            if (this.fieldTimers[fieldId]) {
                const focusTime = Date.now() - this.fieldTimers[fieldId];
                if (this.currentSession.steps[stepType]) {
                    this.currentSession.steps[stepType].focus_time_ms += focusTime;
                }
                delete this.fieldTimers[fieldId];
            }
        });
    }

    // 记录登录尝试
    recordLoginAttempt(isSuccess) {
        if (!this.currentSession.steps.login) {
            this.currentSession.steps.login = {
                attempts: 0,
                success_time: null,
                error_timestamps: [],
                input_changes: 0,
                focus_time_ms: 0
            };
        }
        
        this.currentSession.steps.login.attempts++;
        
        if (isSuccess) {
            this.currentSession.steps.login.success_time = Date.now();
            this.currentSession.completion_status = 'completed';
            
            // 计算总时间
            this.currentSession.total_time_seconds = Math.round(
                (Date.now() - this.currentSession.performance_metrics.first_login_attempt_time) / 1000
            );
        } else {
            this.currentSession.steps.login.error_timestamps.push(new Date().toISOString());
            // 登录失败也扣分
            this.currentSession.score -= 5;
        }
        
        this.updatePerformanceMetrics();
        return this.currentSession.steps.login.attempts;
    }

    // 记录OTP尝试
    recordOTPAttempt(isSuccess) {
        if (!this.currentSession.steps.otp) {
            this.currentSession.steps.otp = {
                attempts: 0,
                success_time: null,
                error_timestamps: [],
                input_changes: 0,
                focus_time_ms: 0
            };
        }
        
        this.currentSession.steps.otp.attempts++;
        
        if (isSuccess) {
            this.currentSession.steps.otp.success_time = Date.now();
            this.currentSession.completion_status = 'completed';
        } else {
            this.currentSession.steps.otp.error_timestamps.push(new Date().toISOString());
            // OTP失败也扣分
            this.currentSession.score -= 5;
        }
        
        this.updatePerformanceMetrics();
        return this.currentSession.steps.otp.attempts;
    }

    // 更新性能指标
    updatePerformanceMetrics() {
        const session = this.currentSession;
        
        // 计算总错误数
        session.performance_metrics.total_errors = 
            (session.steps.login ? (session.steps.login.attempts - (session.steps.login.success_time ? 1 : 0)) : 0) +
            (session.steps.otp ? (session.steps.otp.attempts - (session.steps.otp.success_time ? 1 : 0)) : 0);
        
        // 计算犹豫分数
        session.performance_metrics.hesitation_score = this.calculateHesitationScore();
    }

    // 计算犹豫分数
    calculateHesitationScore() {
        let totalFocus = 0;
        let totalChanges = 0;
        
        if (this.currentSession.steps.login) {
            totalFocus += this.currentSession.steps.login.focus_time_ms;
            totalChanges += this.currentSession.steps.login.input_changes;
        }
        
        if (this.currentSession.steps.otp) {
            totalFocus += this.currentSession.steps.otp.focus_time_ms;
            totalChanges += this.currentSession.steps.otp.input_changes;
        }
        
        return Math.round((totalFocus) / 1000 + totalChanges * 0.5);
    }

    // 导出数据为JSON格式
    exportDataAsJSON() {
        try {
            const sessions = this.getSessions();
            return {
                export_timestamp: new Date().toISOString(),
                total_sessions: sessions.length,
                completed_sessions: sessions.filter(s => s.completion_status === 'completed').length,
                sessions: sessions
            };
        } catch (error) {
            console.error('导出JSON数据失败:', error);
            return { error: error.message };
        }
    }

    // 导出数据为CSV格式
    exportDataAsCSV() {
        try {
            const sessions = this.getSessions();
            if (sessions.length === 0) return '';

            const headers = [
                'session_id', 'timestamp', 'completion_status', 'score', 'total_time_seconds',
                'login_attempts', 'otp_attempts', 'total_errors', 'hesitation_score',
                'login_focus_ms', 'otp_focus_ms', 'login_input_changes', 'otp_input_changes',
                'attack_interactions_count', 'user_agent'
            ];

            let csv = headers.join(',') + '\n';

            sessions.forEach(session => {
                const attackCount = session.attack_interactions ? session.attack_interactions.length : 0;
                
                const row = [
                    `"${session.session_id}"`,
                    `"${session.timestamp}"`,
                    `"${session.completion_status}"`,
                    session.score || 100,
                    session.total_time_seconds || 0,
                    session.steps?.login?.attempts || 0,
                    session.steps?.otp?.attempts || 0,
                    session.performance_metrics?.total_errors || 0,
                    session.performance_metrics?.hesitation_score || 0,
                    session.steps?.login?.focus_time_ms || 0,
                    session.steps?.otp?.focus_time_ms || 0,
                    session.steps?.login?.input_changes || 0,
                    session.steps?.otp?.input_changes || 0,
                    attackCount,
                    `"${session.environment?.user_agent?.replace(/"/g, '""') || ''}"`
                ];

                csv += row.join(',') + '\n';
            });

            return csv;
        } catch (error) {
            console.error('导出CSV数据失败:', error);
            return 'error';
        }
    }

    // 清空所有数据
    clearAllData() {
        try {
            localStorage.removeItem(this.storageKey);
            console.log('所有数据已清除');
            return true;
        } catch (error) {
            console.error('清除数据失败:', error);
            return false;
        }
    }

    // 获取统计数据
    getStatistics() {
        try {
            const sessions = this.getSessions();
            const completedSessions = sessions.filter(s => s.completion_status === 'completed');
            
            return {
                total_sessions: sessions.length,
                completed_sessions: completedSessions.length,
                completion_rate: sessions.length > 0 ? (completedSessions.length / sessions.length * 100).toFixed(1) : 0,
                average_time: completedSessions.length > 0 ? 
                    (completedSessions.reduce((sum, s) => sum + (s.total_time_seconds || 0), 0) / completedSessions.length).toFixed(1) : 0,
                average_errors: completedSessions.length > 0 ? 
                    (completedSessions.reduce((sum, s) => sum + (s.performance_metrics?.total_errors || 0), 0) / completedSessions.length).toFixed(1) : 0,
                average_score: sessions.length > 0 ? 
                    (sessions.reduce((sum, s) => sum + (s.score || 100), 0) / sessions.length).toFixed(1) : 100
            };
        } catch (error) {
            console.error('获取统计数据失败:', error);
            return {
                total_sessions: 0,
                completed_sessions: 0,
                completion_rate: 0,
                average_time: 0,
                average_errors: 0,
                average_score: 100
            };
        }
    }

    // 检查是否有数据
    hasData() {
        const sessions = this.getSessions();
        return sessions.length > 0;
    }
}

// 工具函数 - 下载文件
function downloadFile(content, fileName, contentType) {
    try {
        const blob = new Blob([content], { type: contentType });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
        return true;
    } catch (error) {
        console.error('下载文件失败:', error);
        return false;
    }
}

// 全局实例化，确保在整个应用中可用
if (typeof window !== 'undefined') {
    window.AIDataCollector = AIDataCollector;
    window.downloadFile = downloadFile;
}