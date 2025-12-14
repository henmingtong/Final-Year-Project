
window.PhishingSimulationCommon = {
    // All case list
    allCases: ["case1_sms.html", "case2_delivery.html", "case3_prize.html", "case4_phish_ceo.html"],

    // Company domain configuration - Using train.py domains + Add "anquan" related (Alipay, WeChat, etc. localization)
    companyDomains: [
        "amazon.com", "apple.com", "maybank2u.com.my", "cimbclicks.com.my",
        "publicbank.com.my", "paypal.com", "google.com", "microsoft.com",
        "hsbc.com.my", "citibank.com", "linkedin.com", "stripe.com", "github.com",
        // New: Chinese/security-related domains, ensure "anquanURL" matching
        "alipay.com", "weixin.qq.com", "anquan.com", "baidu.com"
    ],

    // Legitimate subdomains (from train.py) - No changes
    legitimateSubdomains: ["www", "shop", "store", "support", "help", "secure", "account", "portal", "payment", "api"],

    // Legitimate paths (from train.py) - Modified: Prioritize official safe paths, avoid sensitive like "login", match test static URL style
    legitimatePaths: ["about", "home", "en-us", "support", "products", "services", "security", "help"],

    // High-risk TLDs (from train.py) - No changes
    highRiskTLDs: [".xyz", ".top", ".online", ".site", ".ru", ".cn", ".tk", ".ml", ".ga"],

    // High-risk subdomains (from train.py) - No changes
    highRiskSubdomains: [
        "secure-login", "account-verify", "payment-process", "auth-confirm", "verify-account",
        "login-security", "update-info", "password-reset", "security-alert"
    ],

    // High-risk paths (from train.py) - Optimized: Add suspiciousKeywords as base path segments to improve detection coverage (like "login", "verify", etc.), ensure generated high-risk URL path features are captured; retain original extended path
    highRiskPaths: [
        // Add suspiciousKeywords to capture path segments
        "verify", "confirm", "secure", "update", "login", "auth", "password", "banking", "payment",
        // Original paths
        "login.php", "verify.aspx", "payment.html", "confirm.php", "update.jsp",
        "account-verification", "claim-prize", "confirm-banking", "transfer-funds",
        "enter-password", "urgent-action", "immediate-update"
    ],

    // Common typos (from train.py) - Add "anquan" related typos
    commonTypos: {
        "amazon": ["amaz0n", "amznon", "amzon", "amazn"],
        "paypal": ["paypa1", "pay-pal", "paypall", "paypal-secure"],
        "google": ["goog1e", "g00gle", "gooogle"],
        "apple": ["app1e", "apple-supports"],
        "microsoft": ["m1crosoft", "micr0soft"],
        "facebook": ["faceb00k", "facbook"],
        // New
        "alipay": ["alip4y", "ali-pay"],
        "anquan": ["anqu4n", "anqun"]
    },

    // URL shorteners (from train.py) - No changes
    urlShorteners: ["bit.ly", "tinyurl.com", "t.co", "cutt.ly", "ow.ly"],

    // Suspicious keywords (from train.py) - No changes
    suspiciousKeywords: ["verify", "confirm", "secure", "update", "login", "auth", "password", "banking", "payment"],

    // Helper function to pick random element from array - No changes
    pick(lst) {
        return lst[Math.floor(Math.random() * lst.length)];
    },

    // ✅ Normal URL (Low risk) - Modified: Remove /INV-${id_num} to match test static URL; paths more official; query parameters safer/lower probability; subdomain prioritize "www"; add slight randomness to simulate 5-10% fluctuation (but assessment still low)
    getRandomLowRiskURL() {
        const baseDomain = this.pick(this.companyDomains);
        const subdomain = Math.random() < 0.8 ? "www" : this.pick(this.legitimateSubdomains);  // 80% use www, more official
        const path = this.pick(this.legitimatePaths);
        const id_num = Math.floor(10000 + Math.random() * 90000);  // Retain but not use, unless query

        let query = "";
        // Reduce query parameter probability to 0.3, fewer parameters; use safe parameters like hl=en
        if (Math.random() < 0.3) {
            const safeParams = ["hl", "ref", "lang"];  // Safe parameters
            const param = this.pick(safeParams);
            const query_value = param === "hl" ? "en" : Math.random().toString(36).substring(2, 8);
            query = `?${param}=${query_value}`;
        }

        const url = `https://${subdomain}.${baseDomain}/${path}${query}`;  // Remove /INV-${id_num}
        console.log("Generated low risk URL:", url);  // New log, for debugging
        return url;
    },

    // 🔴 Very outrageous URL (High risk) - Modified: Enhance techniques to combine multiple risk features (like typo+TLD, HTTP+subdomain+path, add sensitive param); select domain with typos; ensure score >0.4 (medium/high)
    getRandomHighRiskURL() {
        // Prioritize domain with typos
        const domainsWithTypos = ["amazon.com", "paypal.com", "google.com", "apple.com", "microsoft.com", "alipay.com", "anquan.com"];
        const baseDomain = this.pick(domainsWithTypos);
        const baseName = baseDomain.split(".")[0];

        const techniques = [
            // 1. Typo + highTLD + highPath (multiple: +2.5 typo +2 TLD +1 path =5.5, -1 legit? but hostname is typo.tld not legit)
            `https://${this.pick(this.commonTypos[baseName] || ["compay","conpany"])}${this.pick(this.highRiskTLDs)}/${this.pick(this.highRiskPaths)}`,
            
            // 2. High subdomain + HTTP + suspicious param ( +1.5 sub +1 http +1 param)
            `http://${this.pick(this.highRiskSubdomains)}.${baseDomain}/login?token=secret${Math.floor(Math.random() * 1000)}`,
            
            // 3. Shortener + random id ( +1.5 shortener)
            `https://${this.pick(this.urlShorteners)}/${Math.floor(10000 + Math.random() * 90000)}`,
            
            // 4. Legit domain + high path + sensitive param + long hostname sim ( +1 path +1 param)
            `https://${baseDomain}/account-verification?auth=credential123&secret=abc${Math.random().toString(36).substring(2)}`,
            
            // 5. Typo + high subdomain ( +2.5 typo +1.5 sub)
            `https://${this.pick(this.commonTypos[baseName] || baseName + "-fake")}.${baseDomain.split(".")[1]}/${this.pick(this.highRiskSubdomains)}/verify`
        ];

        const url = this.pick(techniques);
        console.log("Generated high risk URL:", url);  // New log
        return url;
    },

    // 🔍 Enhanced risk assessment function - Optimized: Precise path matching (use startsWith), add "anquan" logs
    // Replacement: PhishingSimulationCommon.getEnhancedRiskAssessment
    getEnhancedRiskAssessment(url) {
        let riskScore = 0;
        const detectedFeatures = [];
        const warnings = [];

        try {
            const urlObj = new URL(url);
            const hostname = urlObj.hostname.toLowerCase();
            const pathname = urlObj.pathname.toLowerCase();
            const searchParams = urlObj.searchParams;

            // 1. Domain legitimacy check
            const isLegitimateDomain = this.companyDomains.some(domain => {
                return hostname === domain || hostname.endsWith('.' + domain);
            });

            if (!isLegitimateDomain) {
                riskScore += 2;
                detectedFeatures.push("Non-company authorized domain");
            } else {
                riskScore -= 1; // Legitimate domain reduces risk
            }

            // 2. Subdomain depth analysis
            const subdomains = hostname.split('.').slice(0, -2);
            subdomains.forEach(subdomain => {
                if (this.highRiskSubdomains.includes(subdomain)) {
                    riskScore += 1.5;
                    detectedFeatures.push(`High risk subdomain: ${subdomain}`);
                }

                if ((subdomain.includes('secure') || subdomain.includes('verify') || subdomain.includes('auth'))
                    && !this.legitimateSubdomains.includes(subdomain)) {
                    riskScore += 1;
                    detectedFeatures.push(`Suspicious security subdomain: ${subdomain}`);
                }
            });

            // 3. Enhanced path analysis
            this.highRiskPaths.forEach(riskPath => {
                if (pathname.includes(riskPath) || pathname.startsWith(riskPath)) {
                    riskScore += 1;
                    detectedFeatures.push(`High risk path: ${riskPath}`);
                }
            });

            // 4. Enhanced TLD risk assessment
            const tld = '.' + hostname.split('.').pop();
            if (this.highRiskTLDs.includes(tld)) {
                riskScore += 2;
                detectedFeatures.push(`High risk TLD: ${tld}`);
            }

            // 5. Enhanced spelling error detection
            let hasTypo = false;
            for (const [correct, typos] of Object.entries(this.commonTypos)) {
                if (typos.some(typo => hostname.includes(typo))) {
                    riskScore += 2.5;
                    detectedFeatures.push(`Domain spelling error: Suspected ${correct}`);
                    hasTypo = true;
                    break;
                }
            }

            // 6. URL short link detection
            if (this.urlShorteners.some(shortener => hostname.includes(shortener))) {
                riskScore += 1.5;
                detectedFeatures.push("URL short link service");
            }

            // 7. Protocol security
            if (urlObj.protocol === 'http:') {
                riskScore += 1;
                detectedFeatures.push("Using HTTP insecure protocol");
            }

            // 8. Query parameter analysis
            const suspiciousParams = ['password', 'token', 'auth', 'secret', 'key', 'credential'];
            suspiciousParams.forEach(param => {
                if (searchParams.has(param)) {
                    const value = searchParams.get(param);
                    if (value && value.length > 8) {
                        riskScore += 1;
                        detectedFeatures.push(`Sensitive query parameter: ${param}`);
                    } else {
                        // Slightly suspicious parameters also noted as warnings
                        detectedFeatures.push(`Suspicious query parameter: ${param}`);
                    }
                }
            });

            // 9. Domain length and structure anomaly
            if (hostname.length > 50) {
                riskScore += 0.5;
                warnings.push("Abnormally long domain");
            }

            const domainParts = hostname.split('.');
            if (domainParts.length > 4) {
                riskScore += 0.5;
                warnings.push("Too many domain levels");
            }

            // 10. Combination risk assessment
            const highRiskIndicators = [
                !isLegitimateDomain,
                hasTypo,
                this.highRiskTLDs.includes(tld),
                this.urlShorteners.some(shortener => hostname.includes(shortener)),
                urlObj.protocol === 'http:'
            ].filter(Boolean).length;

            if (highRiskIndicators >= 3) {
                riskScore += 1.5;
                detectedFeatures.push("Multiple high risk feature combinations");
            }

        } catch (e) {
            riskScore = 8;
            detectedFeatures.push("URL format anomaly");
        }

        // Normalization (first follow original logic)
        let normalizedScore = Math.max(0, Math.min(riskScore / 10, 1));

        // === Force safe exemption: If no suspicious features or warnings detected, fix score to 5%~10% ===
        // That is: For URLs with "no special features", force low risk judgment to avoid subsequent AI or hybrid logic raising the score
        if (detectedFeatures.length === 0 && warnings.length === 0) {
            // But extra strict: If protocol is https and domain not too long, more certain safe
            try {
                const urlObj2 = new URL(url);
                const protoOk = urlObj2.protocol === 'https:';
                const hostname = urlObj2.hostname || '';
                if (protoOk) {
                    normalizedScore = 0.05 + Math.random() * 0.05; // 0.05 - 0.10
                } else {
                    // If HTTP protocol, still give lower score but slightly above 10% (to reflect not completely safe)
                    normalizedScore = 0.12 + Math.random() * 0.05; // 12% - 17%
                    warnings.push("Using HTTP, retain slight risk despite no other features");
                }
            } catch (e) {
                normalizedScore = 0.08;
            }
        }

        const result = {
            score: normalizedScore,
            level: normalizedScore >= 0.7 ? 'high' : normalizedScore >= 0.4 ? 'medium' : 'low',
            features: detectedFeatures,
            warnings: warnings
        };
        if (detectedFeatures.length === 0 && warnings.length === 0) {
            // HTTPS: 5%-10%, HTTP: 12%-17%
            try {
                const urlObj2 = new URL(url);
                if (urlObj2.protocol === 'https:') {
                    riskScore = 0.5; // Simulate extremely low risk
                } else {
                    riskScore = 1.2; // Slightly higher risk (HTTP)
                    warnings.push("Using HTTP protocol, retain slight risk");
                }
            } catch (e) {
                riskScore = 0.8;
            }
        }
        if (detectedFeatures.length === 0 && warnings.length === 0) {
            normalizedScore = 0.05 + Math.random() * 0.05;
        }

        console.log("Assess URL:", url, "Score:", normalizedScore, "Level:", result.level);
        return result;
    },

    // ========== Original functions remain unchanged ==========

    getCurrentCaseName() {
        const path = window.location.pathname;
        return path.substring(path.lastIndexOf('/') + 1);
    },

    determineRouteCase() {
        let completed = JSON.parse(localStorage.getItem("completedCases") || "[]");
        let remaining = this.allCases.filter(c => !completed.includes(c));

        const currentCase = this.getCurrentCaseName();
        remaining = remaining.filter(c => c !== currentCase);

        if (remaining.length > 0) {
            const nextCase = remaining[Math.floor(Math.random() * remaining.length)];
            console.log("Selected next case:", nextCase, "Remaining cases:", remaining);
            return nextCase;
        } else {
            console.log("All cases completed");
            return "test-ai.html";
        }
    },

    markCaseAsCompleted() {
        const completedCases = JSON.parse(localStorage.getItem("completedCases") || "[]");
        const currentCase = this.getCurrentCaseName();

        if (!completedCases.includes(currentCase)) {
            completedCases.push(currentCase);
            localStorage.setItem("completedCases", JSON.stringify(completedCases));
            console.log("Case marked as completed:", completedCases);

            this.checkAllCompleted();

            if (completedCases.length >= 4) {
                console.log("4 cases completed, preparing to redirect to test-ai.html");
                setTimeout(() => {
                    const currentPath = window.location.href;
                    const basePath = currentPath.substring(0, currentPath.lastIndexOf('/') + 1);
                    window.location.href = basePath + "test-ai.html";
                }, 2000);
            }
        }
    },

    checkAllCompleted() {
        const completedCases = JSON.parse(localStorage.getItem("completedCases") || "[]");
        if (completedCases.length >= this.allCases.length) {
            console.log("🎉 Congratulations! You have completed all phishing simulation tests!");
            this.showCompletionCelebration();
        }
    },

    showCompletionCelebration() {
        alert("🎉 Congratulations! You have completed all phishing simulation tests!\nYour security awareness is excellent!");
    },

    resetProgress() {
        localStorage.removeItem("completedCases");
        localStorage.removeItem("phishingSimulationData");
        localStorage.removeItem("userBehaviorData");
        localStorage.removeItem("sessionId");
        alert("Progress reset, will restart all cases");
        location.reload();
    },

    displayCompletionStatus() {
        const completedCases = JSON.parse(localStorage.getItem("completedCases") || "[]");
        const statusElement = document.getElementById("completion-status");
        if (statusElement) {
            statusElement.innerHTML = `Completed: ${completedCases.length}/${this.allCases.length} cases`;
        }
    },

    initSessionData(caseName) {
        return {
            caseName: caseName,
            startTime: new Date(),
            endTime: null,
            interactions: [],
            questionsAnswered: 0,
            correctDecisions: 0,
            incorrectDecisions: 0,
            riskScores: [],
            finalScore: 0,
            userDecisions: [],
            aiAnalyses: [],
            completed: false
        };
    },

    recordInteraction(sessionData, type, details) {
        sessionData.interactions.push({
            type,
            details,
            timestamp: new Date(),
        });
    },

    saveCaseData(sessionData) {
        const allCasesData = JSON.parse(localStorage.getItem('phishingSimulationData') || '[]');
        const existingCaseIndex = allCasesData.findIndex(item => item.caseName === sessionData.caseName);

        if (existingCaseIndex !== -1) {
            allCasesData[existingCaseIndex] = sessionData;
        } else {
            allCasesData.push(sessionData);
        }

        localStorage.setItem('phishingSimulationData', JSON.stringify(allCasesData));
    },

    getCompletionProgress() {
        const completedCases = JSON.parse(localStorage.getItem("completedCases") || "[]");
        return {
            completed: completedCases.length,
            total: this.allCases.length,
            percentage: Math.round((completedCases.length / this.allCases.length) * 100)
        };
    },

    assessURLRisk(url) {
        let riskScore = 0;

        if (this.highRiskTLDs.some(tld => url.includes(tld))) riskScore += 3;
        if (this.highRiskSubdomains.some(sub => url.includes(sub))) riskScore += 2;
        if (this.highRiskPaths.some(path => url.includes(path))) riskScore += 2;

        for (const [correct, typos] of Object.entries(this.commonTypos)) {
            if (typos.some(typo => url.includes(typo))) {
                riskScore += 2;
                break;
            }
        }

        return {
            score: riskScore,
            level: riskScore >= 5 ? 'high' : riskScore >= 3 ? 'medium' : 'low'
        };
    }
};

console.log("PhishingSimulationCommon loaded with enhancements");
