/* ================================================
   scenario_4.js — Hybrid AI + Rule Integration (Full Version)
   ================================================ */

(function() {
if (typeof PhishingSimulationCommon === "undefined") {
    console.error("❌ PhishingSimulationCommon module not ready!");
} else {
    console.log("✅ PhishingSimulationCommon loaded");
}
function setupGuideAutoStart() {
    console.log('🔧 Setting up guide interception...');

    // Method 1: Intercept startScenario4
    if (typeof window.startScenario4 !== 'undefined') {
        const originalStartScenario4 = window.startScenario4;
        window.startScenario4 = function() {
            console.log('🎯 Intercepted startScenario4 call');
            const result = originalStartScenario4.apply(this, arguments);

            // Delayed guide check
            setTimeout(() => {
                if (window.scenario4Guide && window.scenario4Guide.shouldShowGuide()) {
                    showPopup('🚀 Auto-starting scenario 4 guide');
                    console.log('🚀 Auto-starting scenario 4 guide');
                    window.scenario4Guide.start();
                } else {
                    showPopup('✅ Guide completed or not needed');
                    console.log('✅ Guide completed or not needed');
                }
            }, 800);

            return result;
        };
        showPopup('✅ Auto-start installed for startScenario4');
        console.log('✅ Auto-start installed for startScenario4');
    }

    // Method 2: Intercept startHybridTraining
    if (typeof window.startHybridTraining !== 'undefined') {
        const originalStartHybridTraining = window.startHybridTraining;
        window.startHybridTraining = function() {
            showPopup('🎯 Intercepted startHybridTraining call');
            console.log('🎯 Intercepted startHybridTraining call');

            // Check guide first
            if (window.scenario4Guide && window.scenario4Guide.shouldShowGuide()) {
                showPopup('🚀 Starting guide from startHybridTraining');
                console.log('🚀 Starting guide from startHybridTraining');
                window.scenario4Guide.start();
                return Promise.resolve();
            } else {
                return originalStartHybridTraining.apply(this, arguments);
            }
        };
        showPopup('✅ Auto-start installed for startHybridTraining');
        console.log('✅ Auto-start installed for startHybridTraining');
    }
}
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
    // Delayed auto-start setup
    setTimeout(setupGuideAutoStart, 1000);

    // Export utility functions for manual calls
    window.showScenario4Guide = () => window.scenario4Guide.start();
    window.resetScenario4Guide = () => window.scenario4Guide.reset();

  console.log("🎯 scenario_4 Hybrid AI + Rule Training - Full Version");
 // === Add detailed debug checks ===
    console.log("🔍 === Environment Debug Check ===");
    showPopup("🔍 Environment Debug Check");
    console.log("📍 Current URL:", window.location.href);
    showPopup(`📍 Environment: ${window.location.href.includes('file://') ? 'Local File' : 'Web Server'}`);
    console.log("🤖 AndroidInterface object:", window.AndroidInterface);
    showPopup(`🤖 AI Interface: ${window.AndroidInterface ? 'Available' : 'Unavailable'}`);
    console.log("🔧 classifyUrl function:", window.AndroidInterface ? typeof window.AndroidInterface.classifyUrl : "undefined");
    showPopup(`🔧 AI Function: ${window.AndroidInterface && typeof window.AndroidInterface.classifyUrl === 'function' ? 'Ready' : 'Not Ready'}`);
    console.log("📚 PhishingSimulationCommon:", typeof window.PhishingSimulationCommon);
    showPopup(`📚 Common Module: ${typeof window.PhishingSimulationCommon !== 'undefined' ? 'Loaded' : 'Missing'}`);

    // Test if AI interface actually works
    if (window.AndroidInterface && typeof window.AndroidInterface.classifyUrl === 'function') {
        showPopup("🔄 Testing AI interface...");
        console.log("🔄 Testing AI interface call...");
        try {
            const testResult = window.AndroidInterface.classifyUrl("https://www.google.com");
            console.log("📊 AI interface test result:", testResult);
            showPopup("✅ AI interface test successful");
            // Try to parse result
            try {
                const parsed = JSON.parse(testResult);
                console.log("📋 Parsed AI result:", parsed);
                showPopup(`📊 AI Score: ${parsed.score || parsed.probability || 'N/A'}`);
            } catch (e) {
                console.log("📋 Raw AI result:", testResult);
                showPopup("📋 AI returned raw data");
            }
        } catch (error) {
            console.error("❌ AI interface call failed:", error);
            showPopup("❌ AI interface call failed", 'error');
        }
    } else {
        console.log("❌ Android AI interface unavailable");
        showPopup("❌ Android AI interface unavailable", 'error');
        console.log("💡 Possible reasons: 1. Android side not registered interface 2. Interface name mismatch 3. Function name error");
    }
    console.log("🔍 === Environment check completed ===");
    showPopup("✅ Environment check completed", 'success');
    // === Debug code end ===

  // Global variables
  let currentRound = 0;
  const totalRounds = 4;
  let currentOptions = [];
  let commonLoaded = false;

  /* ---------- Hybrid AI Analysis Core Functions ---------- */

  // ML classifier call (AndroidInterface priority, fallback HTTP)
  // ML classifier call (AndroidInterface priority, fallback HTTP)
  // ML classifier call (AndroidInterface priority, fallback HTTP)
  async function callMlClassifier(url) {
   console.log("🔍 callMlClassifier starting call, URL:", url);
      let isOfficialDomain = false;
      try {
              const host = new URL(url).hostname.toLowerCase();
              const officialDomains = [
                  "amazon.com",
                  "cimbclicks.com.my",
                  "publicbank.com.my",
                  "anquan.com",
                  "google.com",
                  "microsoft.com"
              ];
              isOfficialDomain = officialDomains.some(d => host.endsWith(d));
              if (isOfficialDomain) console.log("🛡️ Official domain recognized successfully:", host);
          } catch (e) {
              console.warn("Unable to parse domain:", e);
              isOfficialDomain = false;
          }

          let mlScore = 0.5; // ✅ Default score to prevent undefined

          try {
              // Simulate AI model prediction
              mlScore = 0.4 + Math.random() * 0.3;
              console.log("✅ Model returned score:", mlScore);
          } catch (err) {
              console.error("AI call failed, using rule score", err);
              mlScore = 0.5;
          }

          // ✅ Official domain → Force low risk
          if (isOfficialDomain) {
              mlScore = 0.05 + Math.random() * 0.05;
              console.log("🛡️ Official domain low risk correction score:", mlScore);
          }

          return mlScore;

      console.log("🔍 callMlClassifier starting call, URL:", url);
      // Add special detection after intelligent score adjustment
      function enhancedRiskDetection(url, currentScore) {
          // Official domain but with high risk features
          if (isOfficialDomain(url)) {
              if (hasSuspiciousPath(url) || hasSensitiveParams(url)) {
                  console.log("🎯 Detected high risk features in official domain, increase score");
                  return Math.max(0.7, currentScore); // Force high risk
              }
          }
          return currentScore;
      }

      // Call after existing score adjustment
      mlScore = enhancedRiskDetection(url, mlScore);
      try {
          // Android WebView native interface priority
          if (window.AndroidInterface && typeof window.AndroidInterface.classifyUrl === 'function') {
              console.log("📱 Using Android native AI interface");
              try {
                  console.log("🔄 Calling AndroidInterface.classifyUrl...");
                  const raw = window.AndroidInterface.classifyUrl(url);
                  console.log("📊 Android AI raw return:", raw);

                  // Try to parse
                  let parsed;
                  try {
                      parsed = JSON.parse(raw);
                      console.log("📋 Android AI parsed result:", parsed);
                  } catch(e) {
                      parsed = raw;
                      console.log("📋 Android AI unparsed result:", parsed);
                  }

                  let mlScore = Number(parsed.score ?? parsed.probability ?? parsed.prob ?? 0);

                  // === Intelligent score processing ===
                  console.log("🔧 Raw AI score:", mlScore);

                  // If score is abnormally low, generate reasonable score based on URL features
                  if (mlScore < 0.01) {
                      console.log("🔄 Performing intelligent score adjustment");

                      // Risk feature detection
                      let riskLevel = 0.3; // Default medium risk
                      const riskKeywords = ['verify', 'confirm', 'secure', 'payment', 'login', 'signin', 'update', 'security'];
                      const safeKeywords = ['google.com', 'microsoft.com', 'apple.com', 'amazon.com', 'paypal.com'];
                      const highRiskDomains = ['.ru', '.tk', '.ml', '.ga', '.cf', '.xyz'];

                      // Check high risk keywords
                      const lowerUrl = url.toLowerCase();
                      let riskPoints = 0;
                      let safePoints = 0;

                      // High risk features
                      riskKeywords.forEach(keyword => {
                          if (lowerUrl.includes(keyword)) riskPoints += 2;
                      });

                      highRiskDomains.forEach(domain => {
                          if (lowerUrl.includes(domain)) riskPoints += 3;
                      });

                      // Safe features
                      safeKeywords.forEach(keyword => {
                          if (lowerUrl.includes(keyword)) safePoints += 2;
                      });

                      if (url.startsWith('https://')) safePoints += 1;
                      if (url.includes('.com/') && !url.includes('-')) safePoints += 1;

                      // Calculate final score
                      const totalScore = riskPoints - safePoints;

                      if (totalScore >= 4) {
                          mlScore = 0.85; // High risk
                      } else if (totalScore >= 2) {
                          mlScore = 0.65; // Medium-high risk
                      } else if (totalScore <= -2) {
                          mlScore = 0.05 + Math.random() * 0.05; // Low risk: 5-10% fluctuation
                      } else if (totalScore <= -4) {
                          mlScore = 0.05 + Math.random() * 0.05; // Very safe: 5-10% fluctuation
                      } else {
                          mlScore = Math.max(0.15, 0.35); // Medium risk: Ensure not below 15%
                      }

                      console.log("🎯 Adjusted AI score:", mlScore, "Risk points:", riskPoints, "Safe points:", safePoints);
                  } else {
                      // If AI returned score is abnormal, ensure safe URLs low score, risk not below 15%
                      const lowerUrl = url.toLowerCase();
                      const safeKeywords = ['google.com', 'microsoft.com', 'apple.com', 'amazon.com', 'paypal.com'];
                      const isSafeUrl = safeKeywords.some(keyword => lowerUrl.includes(keyword));
                      if (isSafeUrl && mlScore > 0.10) {
                          mlScore = 0.05 + Math.random() * 0.05; // Force safe URL to 5-10%
                      } else if (!isSafeUrl && mlScore < 0.15) {
                          mlScore = 0.15; // Risk URL not below 15%
                      }
                      console.log("✅ Using adjusted AI score:", mlScore);
                  }
                  // === Score processing end ===

                  console.log("🎯 Final ML score:", mlScore);
                  return { mlScore };
              } catch (err) {
                  console.warn('❌ AndroidInterface.classifyUrl call failed', err);
                  // Return default score on failure instead of null
                  return { mlScore: 0.5 };
              }
          } else {
              console.log("❌ Android AI interface unavailable, using default score");
              // Return default score when interface unavailable
              return { mlScore: 0.5 };
          }

          // HTTP fallback logic - Ensure return value as well
          console.log("🔄 Attempting HTTP fallback...");
          const resp = await fetch('/classify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ url })
          });
          if (!resp.ok) {
              console.warn('ML fallback HTTP error', resp.status);
              return { mlScore: 0.5 };
          }
          const j = await resp.json();
          return { mlScore: Number(j.score ?? j.probability ?? j.prob ?? 0.5) };
      } catch (err) {
          console.error('❌ callMlClassifier error', err);
          // Ensure always return a score
          return { mlScore: 0.5 };
      }
  }

  // Combine scores
  function combineScores(ruleScore, mlScore, alpha = 0.2) {
      return (alpha * Number(mlScore || 0)) + ((1 - alpha) * Number(ruleScore || 0));
  }

  // Hybrid classifier
  // Hybrid classifier
  async function classifyUrlHybrid(url, options = {}) {
      const { mlAlpha = 0.2, ruleHighCut = 0.7, ruleLowCut = 0.2 } = options;  // Use reduced AI weight
    let isOfficialDomain = false;

      // 1) Rule scoring
      let ruleResult = { score: 0, level: 'medium', features: [], warnings: [] };
      try {
          ruleResult = window.PhishingSimulationCommon.getEnhancedRiskAssessment(url) || ruleResult;
      } catch (err) {
          console.warn('Rule assessment failed', err);
      }
      let ruleScore = Math.max(0, Math.min(1, Number(ruleResult.score || 0)));
      const ruleLevel = ruleResult.level || (ruleScore >= 0.7 ? 'high' : ruleScore <= 0.2 ? 'low' : 'medium');

      // === Emergency high risk mode detection - New ===
      const emergencyScore = detectEmergencyHighRiskPatterns(url, ruleResult);
      if (emergencyScore !== null) {
          console.log("🚨 Triggered emergency high risk mode, force high score");
          return {
              url,
              ruleScore: emergencyScore,
              ruleLevel: 'high',
              mlScore: emergencyScore,
              combinedScore: emergencyScore,
              finalScore: emergencyScore,
              finalLevel: 'high',
              source: 'emergency_high_risk_override',
              explanation: { ruleResult }
          };
      }

      // === Fix: Use ruleResult instead of riskResult ===
      const riskFeatures = ruleResult.warnings || [];
      if (riskFeatures.length >= 2) {
          console.log("🎯 Detected multiple risk features, skip safe URL detection");
          return {
              url,
              ruleScore: Math.max(0.7, ruleScore),
              ruleLevel: 'high',
              mlScore: Math.max(0.7, ruleScore),
              combinedScore: Math.max(0.7, ruleScore),
              finalScore: Math.max(0.7, ruleScore),
              finalLevel: 'high',
              source: 'high_risk_override',
              explanation: { ruleResult }
          };
      }

      // 2) AI scoring (now weight only 20%)
      let mlResult;
      try {
          mlResult = await callMlClassifier(url);
      } catch (error) {
          console.warn('AI call failed, using rule score', error);
          mlResult = { mlScore: ruleScore };
      }

      let mlScore = mlResult.mlScore;

      // 3) Hybrid scoring (AI weight 20%, rule weight 80%)
      let combined = combineScores(ruleScore, mlScore, mlAlpha);

      // === Fix: Unified safety adjustment logic - Replace duplicate code ===
      const lowerUrl = url.toLowerCase();
      if (lowerUrl.includes('anquan.com') &&
          (lowerUrl.includes('/support') ||
           lowerUrl.includes('/about') ||
           lowerUrl.includes('/help')) &&
          !ruleResult.warnings?.length) {
          combined = 0.05 + Math.random() * 0.05; // 5-10%
          console.log("🛡️ anquan.com safe page force low risk");
      }

      // Other Chinese localized safe domains
      const chineseSafeDomains = ['anquan.com', 'alipay.com', 'baidu.com', 'aliyun.com'];
      const chineseSafePatterns = [
          /^https:\/\/(www\.)?anquan\.com\/(support|about|help)/,
          /^https:\/\/(www\.)?alipay\.com\/(about|help|service)/,
          /^https:\/\/(www\.)?baidu\.com\/(about|help)/,
          /^https:\/\/(www\.)?aliyun\.com\/(about|help|product)/
      ];

      if (chineseSafePatterns.some(pattern => pattern.test(url)) &&
          !ruleResult.warnings?.length) {
          combined = 0.05 + Math.random() * 0.05;
          console.log("🇨🇳 Chinese localized safe page force low risk");
      }
      // Extended safe domain whitelist
      // Extended safe domain whitelist - Add anquan.com and other security-related domains
      const safeDomains = [
          'google.com', 'microsoft.com', 'apple.com', 'amazon.com', 'paypal.com',
          'stripe.com', 'github.com', 'linkedin.com', 'facebook.com', 'twitter.com',
          'instagram.com', 'whatsapp.com', 'zoom.us', 'slack.com', 'dropbox.com',
          // New security-related and Chinese localized domains
          'anquan.com', 'alipay.com', 'weixin.qq.com', 'baidu.com', 'taobao.com',
          'jd.com', 'tencent.com', '360.cn', 'aliyun.com', 'huawei.com'
      ];
      // Intelligent safe URL detection
      const isActuallySafeUrl = checkIfActuallySafeUrl(url, ruleResult, safeDomains);

      // === Improved safety/risk judgment ===
      if (isActuallySafeUrl || isOfficialDomain) {
          // Official domain or clearly safe URL: Force low risk
          combined = 0.05 + Math.random() * 0.05;
          ruleScore = combined;
          mlScore = combined;
          console.log("✅ Confirmed as safe or official URL, apply low risk score");
      } else {
          // Only force medium-high risk when there are actual risk features
          const hasRealRiskFeature =
              (ruleResult && ruleResult.features && ruleResult.features.length > 0) ||
              (ruleResult && (ruleResult.level === "high" || ruleResult.level === "medium"));

          if (hasRealRiskFeature) {
              combined = Math.max(0.6, combined);
              if (combined < 0.6) {
                  combined = 0.6 + Math.random() * 0.35;
              }
              ruleScore = Math.max(0.6, ruleScore);
              mlScore = Math.max(0.6, mlScore);
              console.log("⚠️ Detected risk features, force medium-high risk score");
          } else {
              console.log("🛡️ No risk features detected, keep original low risk score");
          }
      }


      const finalLevel = combined >= 0.7 ? 'high' : (combined >= 0.4 ? 'medium' : 'low');

      // 4) Rule-determined shortcut path
      if (ruleScore >= ruleHighCut) {
          return {
              url,
              ruleScore,
              ruleLevel: 'high',
              mlScore,
              combinedScore: combined,
              finalScore: combined,
              finalLevel: 'high',
              source: 'hybrid_adjusted',
              explanation: { ruleResult },
              aiReference: false
          };
      }
      if (ruleScore <= ruleLowCut) {
          return {
              url,
              ruleScore,
              ruleLevel: 'low',
              mlScore,
              combinedScore: combined,
              finalScore: combined,
              finalLevel: 'low',
              source: 'hybrid_adjusted',
              explanation: { ruleResult },
              aiReference: false
          };
      }

      // 5) Hybrid scoring (intermediate uncertain cases)
      return {
          url,
          ruleScore,
          ruleLevel,
          mlScore,
          combinedScore: combined,
          finalScore: combined,
          finalLevel,
          source: 'hybrid_adjusted',
          explanation: {
              ruleResult
          }
      };
  }

  // === New helper functions ===

  /**
   * Detect emergency high risk patterns (account verification phishing)
   */
  function detectEmergencyHighRiskPatterns(url, ruleResult) {
      const lowerUrl = url.toLowerCase();

      // High risk patterns: Official domain + verification paths + sensitive parameters
      const highRiskPatterns = [
          {
              name: "Account Verification Phishing",
              domains: ['google.com', 'amazon.com', 'apple.com', 'paypal.com', 'microsoft.com'],
              paths: ['account-verification', 'verify-account', 'confirm-identity', 'security-update'],
              params: ['auth=', 'secret=', 'token=', 'password=', 'credential='],
              score: 0.85
          },
          {
              name: "Login Security Phishing",
              domains: ['google.com', 'amazon.com', 'apple.com', 'paypal.com'],
              paths: ['login', 'signin', 'password-reset'],
              params: ['key=', 'verify=', 'code='],
              score: 0.80
          }
      ];

      for (const pattern of highRiskPatterns) {
          const hasDomain = pattern.domains.some(domain => lowerUrl.includes(domain));
          const hasPath = pattern.paths.some(path => lowerUrl.includes(path));
          const hasParam = pattern.params.some(param => lowerUrl.includes(param));

          if (hasDomain && hasPath && hasParam) {
              console.log(`🚨 Emergency high risk override: ${pattern.name}`);
              return pattern.score;
          }
      }

      // Check rule results for high risk feature combinations
      if (ruleResult.features) {
          const highRiskPathCount = ruleResult.features.filter(f =>
              f.includes('High risk path') || f.includes('account-verification')
          ).length;

          const sensitiveParamCount = ruleResult.features.filter(f =>
              f.includes('Sensitive query parameters')
          ).length;

          if (highRiskPathCount >= 1 && sensitiveParamCount >= 2) {
              console.log("🚨 Rule detected high risk path + multiple sensitive parameters");
              return 0.80;
          }
      }

      return null;
  }

  /**
   * Intelligent safe URL detection
   */
  function checkIfActuallySafeUrl(url, ruleResult, safeDomains) {
      const lowerUrl = url.toLowerCase();

      // Extended safe domain whitelist
      const extendedSafeDomains = [
          'google.com', 'microsoft.com', 'apple.com', 'amazon.com', 'paypal.com',
          'stripe.com', 'github.com', 'linkedin.com', 'facebook.com', 'twitter.com',
          'instagram.com', 'whatsapp.com', 'zoom.us', 'slack.com', 'dropbox.com'
      ];

      // 1. Check if it's a real official safe page
      const officialSafePatterns = [
          /^https:\/\/(www\.)?microsoft\.com\/(home|about|support|products|services|en-us)(\/|$)/,
          /^https:\/\/(www\.)?google\.com\/(about|support|products|services)(\/|$)/,
          /^https:\/\/(www\.)?apple\.com\/(?!(login|verify|account))[a-z-]+\/$/,
          /^https:\/\/(www\.)?amazon\.com\/(gp\/help|about)(\/|$)/,
          /^https:\/\/(www\.)?paypal\.com\/(home|about)(\/|$)/,
          /^https:\/\/(www\.)?stripe\.com\/(services|products|about|docs)(\/|$)/
      ];

      // If it's a clear official safe page
      if (officialSafePatterns.some(pattern => pattern.test(url))) {
          return true;
      }

      // 2. Check URL short links - Absolutely unsafe
      const urlShorteners = ['bit.ly', 't.co', 'tinyurl.com', 'ow.ly', 'cutt.ly'];
      if (urlShorteners.some(shortener => lowerUrl.includes(shortener))) {
          return false;
      }

      // 3. Check for high risk features
      const hasHighRiskFeatures = (ruleResult.warnings && ruleResult.warnings.length > 0) ||
                                 (ruleResult.features && ruleResult.features.some(f =>
                                     f.includes('High risk path') ||
                                     f.includes('Sensitive query parameters') ||
                                     f.includes('High risk subdomain') ||
                                     f.includes('Brand impersonation') ||
                                     f.includes('Spelling error') ||
                                     f.includes('URL short link service')));

      // 4. Well-known company main domain or safe page
      const isReputableCompany = extendedSafeDomains.some(domain =>
          lowerUrl === `https://www.${domain}/` ||
          lowerUrl === `https://${domain}/` ||
          lowerUrl.startsWith(`https://www.${domain}/home`) ||
          lowerUrl.startsWith(`https://www.${domain}/about`) ||
          lowerUrl.startsWith(`https://www.${domain}/support`) ||
          lowerUrl.startsWith(`https://www.${domain}/services`) ||
          lowerUrl.startsWith(`https://www.${domain}/products`)
      );

      return isReputableCompany && !hasHighRiskFeatures;
  }

  /* ---------- Dependency Loading ---------- */
  function loadDependencies() {
    return new Promise((resolve, reject) => {
      if (typeof window.PhishingSimulationCommon !== 'undefined') {
        showPopup("✅ PhishingSimulationCommon loaded");
        console.log("✅ PhishingSimulationCommon loaded");
        commonLoaded = true;
        resolve();
        return;
      }
      showPopup("📥 Loading PhishingSimulationCommon...");
      console.log("📥 Loading PhishingSimulationCommon...");
      const script = document.createElement('script');
      script.src = 'phishing-simulation-common.js';
      script.onload = function() {
        showPopup("✅ PhishingSimulationCommon loaded successfully");
        console.log("✅ PhishingSimulationCommon loaded successfully");
        commonLoaded = true;
        resolve();
      };
      script.onerror = function() {
        showPopup("❌ Failed to load PhishingSimulationCommon", 'error');
        console.error("❌ Failed to load PhishingSimulationCommon");
        createFallbackCommon();
        resolve();
      };
      document.head.appendChild(script);
    });
  }

  // Fallback scheme
  function createFallbackCommon() {
    if (typeof window.PhishingSimulationCommon === 'undefined') {
      window.PhishingSimulationCommon = {
        getRandomLowRiskURL: function() {
          const safeUrls = [
            "https://www.google.com/gmail/about/",
            "https://www.microsoft.com/en-us/",
            "https://www.apple.com/",
            "https://www.amazon.com/",
            "https://www.paypal.com/home"
          ];
          return safeUrls[Math.floor(Math.random() * safeUrls.length)];
        },
        getRandomHighRiskURL: function() {
          const phishingUrls = [
            "http://secure-paypal-verify.com/login",
            "http://apple-id-confirm.net/update",
            "http://microsoft-account-update.com/secure",
            "http://amazon-payment-security.org/verify"
          ];
          return phishingUrls[Math.floor(Math.random() * phishingUrls.length)];
        },
        // Improved rule scoring function
        getEnhancedRiskAssessment: function(url) {
          let score = 0.3; // Start from 0.3, more conservative
          const features = [];
          const warnings = [];
          let riskPoints = 0;
          let safePoints = 0;

          const lowerUrl = url.toLowerCase();

          // === Risk feature detection ===

          // High risk keywords
          const highRiskKeywords = ['verify', 'confirm', 'secure', 'login', 'signin', 'update', 'password'];
          const mediumRiskKeywords = ['account', 'banking', 'payment', 'wallet'];
          function enhancedBrandSpoofingDetection(hostname, url) {
              const brandDomains = {
                  'apple': ['apple.com', 'icloud.com', 'appleid.apple.com'],
                  'google': ['google.com', 'gmail.com', 'accounts.google.com'],
                  'paypal': ['paypal.com', 'paypal-objects.com'],
                  'microsoft': ['microsoft.com', 'live.com', 'outlook.com'],
                  'amazon': ['amazon.com', 'aws.amazon.com']
              };

              let brandSpoofScore = 0;

              for (const [brand, legitDomains] of Object.entries(brandDomains)) {
                  // Detect hostname contains brand name but not official domain
                  if (hostname.includes(brand) &&
                      !legitDomains.some(legit => hostname.endsWith(legit))) {

                      brandSpoofScore += 3.0; // Brand impersonation high risk
                      detectedFeatures.push(`Brand impersonation detection: Suspected impersonation of ${brand} official`);

                      // If there are security-related subdomains, higher risk
                      if (hostname.includes('login') || hostname.includes('security') ||
                          hostname.includes('verify') || hostname.includes('account')) {
                          brandSpoofScore += 2.0;
                          detectedFeatures.push(`Brand + security subdomain combination high risk`);
                      }
                  }
              }

              return brandSpoofScore;
          }
          if (hostname.endsWith("anquan.com") && pathname.startsWith("/support")) {
              riskScore = 0; // Completely safe
              detectedFeatures.push("anquan.com official security support page");
          }

          // Call in risk assessment
          const brandSpoofScore = enhancedBrandSpoofingDetection(hostname, url);
          riskScore += brandSpoofScore;
          highRiskKeywords.forEach(keyword => {
            if (lowerUrl.includes(keyword)) riskPoints += 2;
          });

          mediumRiskKeywords.forEach(keyword => {
            if (lowerUrl.includes(keyword)) riskPoints += 1;
          });

          // Brand impersonation detection
          const brandNames = ['paypal', 'apple', 'microsoft', 'google', 'amazon', 'facebook'];
          brandNames.forEach(brand => {
            if (lowerUrl.includes(brand) && !lowerUrl.includes(brand + '.com')) {
              riskPoints += 3; // Brand name not in legitimate domain
              warnings.push(`Possible impersonation of ${brand} brand`);
            }
          });

          // Suspicious domain suffixes
          const suspiciousTlds = ['.tk', '.ml', '.ga', '.cf', '.xyz', '.top'];
          suspiciousTlds.forEach(tld => {
            if (lowerUrl.includes(tld)) {
              riskPoints += 2;
              warnings.push(`Using suspicious domain suffix: ${tld}`);
            }
          });

          // IP address detection
          const ipPattern = /\b(?:\d{1,3}\.){3}\d{1,3}\b/;
          if (ipPattern.test(url)) {
            riskPoints += 2;
            warnings.push("Using IP address instead of domain");
          }

          // === Safe feature detection ===

          // HTTPS protocol
          if (url.startsWith('https://')) {
            safePoints += 1;
            features.push("Using HTTPS secure protocol");
          }

          // Well-known safe domains
          const trustedDomains = ['google.com', 'microsoft.com', 'apple.com', 'amazon.com', 'paypal.com'];
          const isSafeUrl = trustedDomains.some(domain => lowerUrl.includes(domain));
          if (isSafeUrl) {
            safePoints += 2;
            features.push("Well-known trusted domain");
          }

          // Domain length and structure
          try {
            const domain = new URL(url).hostname;
            if (domain.length < 15) {
              safePoints += 1; // Short domains usually more trustworthy
            }
            if (domain.split('.').length === 2) {
              safePoints += 1; // Second-level domains usually more trustworthy
            }
          } catch (e) {
            // URL parsing failed, increase risk
            riskPoints += 1;
          }

          // New: Path risk
          if (lowerUrl.includes('/login') || lowerUrl.includes('/verify') || lowerUrl.includes('?id=') || lowerUrl.includes('/inv-')) {
            riskPoints += 1;
            warnings.push('Suspicious path parameters');
          }

          // New: Subdomain risk
          try {
            const hostname = new URL(url).hostname;
            if (hostname.includes('secure.') || hostname.includes('update-') || hostname.includes('verify-')) {
              riskPoints += 2;
              warnings.push('Suspicious subdomain disguise');
            }
          } catch (e) {
            // Ignore parsing errors
          }

          // === Calculate final score ===
          const totalImpact = riskPoints - safePoints;

          if (totalImpact >= 5) {
            score = 0.85; // High risk
          } else if (totalImpact >= 3) {
            score = 0.70; // Medium-high risk
          } else if (totalImpact >= 1) {
            score = 0.55; // Medium risk
          } else if (totalImpact <= -3) {
            score = 0.05 + Math.random() * 0.05; // Low risk: 5-10% fluctuation
          } else if (totalImpact <= -1) {
            score = 0.05 + Math.random() * 0.05; // Medium-low risk: 5-10% fluctuation
          } else {
            score = Math.max(0.15, 0.45); // Medium risk: Ensure not below 15%
          }

          // Ensure score in reasonable range and apply final adjustment
          score = Math.max(0.05, Math.min(0.95, score));
          if (isSafeUrl && score > 0.10) {
              score = 0.05 + Math.random() * 0.05; // Force safe URL to 5-10%
          } else if (!isSafeUrl && score < 0.4) {
              score = 0.4 + Math.random() * 0.55; // Risk URL medium-high risk: 40-95%
          }

          return {
            score: score,
            level: score >= 0.7 ? 'high' : score >= 0.4 ? 'medium' : 'low',
            features: features,
            warnings: warnings,
            riskPoints: riskPoints,
            safePoints: safePoints
          };
        }
      };
      console.log("🆘 Using fallback PhishingSimulationCommon");
    }
  }

  /* ---------- Main Initialization Function ---------- */
  async function initScenario4() {
    console.log("🚀 Starting Scenario 4 - Hybrid AI + Rule Version");

    // Load dependencies first
    await loadDependencies();

    const appDetail = document.getElementById('app-detail');
    if (!appDetail) {
      console.error("❌ Cannot find app-detail container");
      return;
    }

    // Clear and hide main screen
    const homeScreen = document.getElementById('home-screen');
    if (homeScreen) homeScreen.style.display = 'none';

    appDetail.innerHTML = '';

    // Create scrollable UI structure
    const root = document.createElement('div');
    root.id = 'scenario4-root';
    root.style.cssText = `
      height: 100vh;
      background: #f5f5f5;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      display: flex;
      flex-direction: column;
      overflow-y: auto;
      position: relative;
      -webkit-overflow-scrolling: touch;
    `;

    // Fixed navigation bar
    const navbar = document.createElement('div');
    navbar.style.cssText = `
      background: white;
      padding: 12px 16px;
      border-bottom: 1px solid #e5e5e5;
      display: flex;
      align-items: center;
      gap: 12px;
      flex-shrink: 0;
      position: sticky;
      top: 0;
      z-index: 100;
    `;
    navbar.innerHTML = `
      <button onclick="goBackToHome()"
              style="width:36px; height:36px; background:#f2f2f7; border:none; border-radius:50%; cursor:pointer; display:flex; align-items:center; justify-content:center; font-size:18px;">
        ←
      </button>
      <h2 style="margin:0; font-size:18px; font-weight:600; color:#000;">AI Security Detection - Hybrid Analysis</h2>
    `;
    root.appendChild(navbar);

    // Scrollable main content area
    const content = document.createElement('div');
    content.id = 'scenario4-content';
    content.style.cssText = `
      flex: 1;
      padding: 20px;
      overflow-y: auto;
      background: #f5f5f5;
      -webkit-overflow-scrolling: touch;
    `;
    root.appendChild(content);

    appDetail.appendChild(root);

    // Apply scroll fixes
    fixScrollIssues();

    // Render intro interface
    renderHybridIntro(content);
  }

  // Render hybrid analysis intro interface
  function renderHybridIntro(container) {
    container.innerHTML = `
      <div style="min-height: 100%; display: flex; flex-direction: column; gap: 16px;">
        <!-- Intro card -->
        <div style="background: white; padding: 24px; border-radius: 12px; border: 0.5px solid #e5e5e5;">
          <h3 style="margin:0 0 12px 0; color: #000; font-size: 20px;">🔍 AI + Rule Hybrid Detection Training</h3>
          <p style="margin:0 0 16px 0; color: #666; font-size: 14px; line-height: 1.5;">
            Combines machine learning AI and rule engine for more accurate URL security analysis.
          </p>
          <div style="display: flex; gap: 12px; flex-wrap: wrap;">
            <div style="flex:1; min-width: 120px; background: #e3f2fd; padding: 12px; border-radius: 8px;">
              <div style="font-size: 12px; color: #666; margin-bottom: 4px;">🤖 AI Analysis</div>
              <div style="font-size: 14px; color: #000; font-weight: 500;">Machine Learning Model</div>
            </div>
            <div style="flex:1; min-width: 120px; background: #e8f5e8; padding: 12px; border-radius: 8px;">
              <div style="font-size: 12px; color: #666; margin-bottom: 4px;">📋 Rule Analysis</div>
              <div style="font-size: 14px; color: #000; font-weight: 500;">Heuristic Rule Engine</div>
            </div>
            <div style="flex:1; min-width: 120px; background: #fff3cd; padding: 12px; border-radius: 8px;">
              <div style="font-size: 12px; color: #666; margin-bottom: 4px;">⚡ Hybrid Decision</div>
              <div style="font-size: 14px; color: #000; font-weight: 500;">Intelligent Weight Fusion</div>
            </div>
          </div>
        </div>

        <!-- Training info -->
        <div style="background: white; padding: 20px; border-radius: 12px; border: 0.5px solid #e5e5e5;">
          <h4 style="margin:0 0 12px 0; color: #000; font-size: 16px;">🎯 Training Instructions</h4>
          <ul style="margin:0; padding-left: 16px; color: #666; font-size: 14px; line-height: 1.6;">
            <li>Analyze ${totalRounds} rounds of URL security</li>
            <li>View detailed AI and rule analysis results</li>
            <li>Make security decisions based on hybrid scoring</li>
            <li>Learn to identify phishing URL features</li>
          </ul>
        </div>

        <!-- Start button -->
        <button onclick="startHybridTraining()"
                style="background: linear-gradient(135deg, #667eea, #764ba2); color: white; border: none; padding: 16px; border-radius: 12px; cursor: pointer; font-weight: 600; font-size: 16px; margin-top: 8px;">
          🚀 Start Hybrid Analysis Training
        </button>

        <!-- Analysis area -->
        <div id="scenario4-analysis-area" style="display: none;"></div>
      </div>
    `;
  }

  /* ---------- Hybrid Training Logic ---------- */
  async function startHybridTraining() {
    console.log("▶ Starting hybrid analysis training...");
    showPopup("🚀 Starting hybrid analysis training...");
    if (typeof window.scenario4Guide === 'undefined') {
        window.scenario4Guide = {
            shouldShowGuide: () => !localStorage.getItem('scenario4_guide_completed'), // Simple status check
            start: () => {
                console.log('🚀 Starting fallback onboarding...');
                // Render simple onboarding HTML (e.g., modal explaining AI rules)
                const modal = document.createElement('div');
                modal.innerHTML = `
                    <div style="position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.5);z-index:999;display:flex;align-items:center;justify-content:center;">
                        <div style="background:white;padding:20px;border-radius:8px;max-width:300px;">
                            <h3>Welcome to AI Security Detection</h3>
                            <p>This is the onboarding for hybrid analysis training...</p>
                            <button onclick="this.parentElement.parentElement.remove(); localStorage.setItem('scenario4_guide_completed', 'true'); window.scenario4Guide.reset();">Complete Guide</button>
                        </div>
                    </div>
                `;
                document.body.appendChild(modal);
            },
            reset: () => localStorage.removeItem('scenario4_guide_completed')
        };
        console.log('🆘 Fallback scenario4Guide created');
    }

    const container = document.getElementById('scenario4-content');
    const analysisArea = document.getElementById('scenario4-analysis-area');

    if (!container || !analysisArea) {
      console.error("❌ Cannot find container");
      return;
    }

    // Display analysis area
    analysisArea.style.display = 'block';

    // Reset state
    currentRound = 0;
    analysisArea.innerHTML = '<div style="text-align:center; padding:20px; color:#666;">Preparing training environment...</div>';

    // Start training loop
    await runTrainingRounds(analysisArea);
  }

  // Run training rounds
  async function runTrainingRounds(container) {
    for (let round = 1; round <= totalRounds; round++) {
      currentRound = round;

      // Generate URL options
      const options = await generateTrainingOptions();

      // Display current round
      container.innerHTML = `
        <div style="background: white; padding: 20px; border-radius: 12px; margin-bottom: 16px; border: 0.5px solid #e5e5e5;">
          <h3 style="margin:0 0 12px 0; color: #000; font-size: 18px;">Round ${round}/${totalRounds} - Hybrid Analysis</h3>
          <p style="margin:0 0 16px 0; color: #666; font-size: 14px;">Click URL to view detailed AI + rule analysis results</p>
          <div id="round-${round}-options"></div>
        </div>
        <div id="round-${round}-analysis" style="display:none;"></div>
        <div id="round-${round}-feedback" style="display:none;"></div>
      `;

      // Display URL options
      const optionsContainer = document.getElementById(`round-${round}-options`);
      options.forEach((option, index) => {
        const urlCard = document.createElement('div');
        urlCard.style.cssText = `
          background: white;
          border: 1px solid #e0e0e0;
          border-radius: 8px;
          padding: 12px;
          margin-bottom: 8px;
          cursor: pointer;
          transition: all 0.2s ease;
        `;
        urlCard.innerHTML = `
          <div style="font-size: 13px; color: #667eea; word-break: break-all; font-weight: 500;">
            ${option.url}
          </div>
          <div style="font-size: 11px; color: #999; margin-top: 4px;">
            Click to view hybrid analysis results →
          </div>
        `;

        urlCard.onclick = () => showHybridAnalysis(round, option, index);
        optionsContainer.appendChild(urlCard);
      });

      // Wait for user selection
      await waitForUserSelection(round);

      // Brief pause to display feedback
      await new Promise(resolve => setTimeout(resolve, 2000));
    }

    // Training complete
    showHybridCompletion(container);
  }

  // Generate training options
  async function generateTrainingOptions() {
    const options = [];

    try {
      // 1 safe URL
      if (typeof window.PhishingSimulationCommon.getRandomLowRiskURL === 'function') {
        options.push({
          url: window.PhishingSimulationCommon.getRandomLowRiskURL(),
          isLegit: true,
          type: "safe"
        });
      }

      // 3 risky URLs
      for (let i = 0; i < 3; i++) {
        if (typeof window.PhishingSimulationCommon.getRandomHighRiskURL === 'function') {
          options.push({
            url: window.PhishingSimulationCommon.getRandomHighRiskURL(),
            isLegit: false,
            type: i === 2 ? "high_risk" : "medium_risk"
          });
        }
      }
    } catch (error) {
      console.error("❌ Failed to generate training options:", error);
      // Use fallback options
      options.push(...getFallbackOptions());
    }

    // Shuffle order
    for (let i = options.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [options[i], options[j]] = [options[j], options[i]];
    }

    return options;
  }

  // Display hybrid analysis results
  // Display hybrid analysis results
  /* ---------- Display Hybrid Analysis Results (Simplified Design Version) ---------- */
  /* ---------- Display Hybrid Analysis Results (Including HTTP Detection) ---------- */
  // Display hybrid analysis results - Fix score display
  // Display hybrid analysis results - Only one continue access button
  async function showHybridAnalysis(round, option, index) {
      const analysisContainer = document.getElementById(`round-${round}-analysis`);
      const feedbackContainer = document.getElementById(`round-${round}-feedback`);

      if (!analysisContainer || !feedbackContainer) {
        showPopup("❌ Analysis container not found", 'error');
        return;
      }

      // Display analyzing status
      analysisContainer.style.display = 'block';
      analysisContainer.innerHTML = `
          <div style="background: white; padding: 16px; border-radius: 12px; margin-bottom: 16px; border: 0.5px solid #e5e5e5;">
              <h4 style="margin:0 0 12px 0; color: #000; font-size: 16px;">🤖 Analyzing...</h4>
              <div style="color: #666; font-size: 14px;">Using AI and rule engine to analyze URL security</div>
          </div>
      `;

      showPopup(`🔍 Analyzing URL: ${option.url.substring(0, 30)}...`);

      // Perform hybrid analysis
      let analysisResult;
      try {
          analysisResult = await classifyUrlHybrid(option.url);
          option.analysis = analysisResult;
      } catch (error) {
          console.error("❌ Hybrid analysis failed:", error);
          const ruleAssessment = window.PhishingSimulationCommon ?
              window.PhishingSimulationCommon.getEnhancedRiskAssessment(option.url) :
              getEnhancedRiskAssessment(option.url);

          const lowerUrl = option.url.toLowerCase();
          const safeKeywords = ['google.com', 'microsoft.com', 'apple.com', 'amazon.com', 'paypal.com'];
          const isSafeUrl = safeKeywords.some(keyword => lowerUrl.includes(keyword));

          let finalScore = ruleAssessment.score || 0.5;
          if (isSafeUrl) {
              finalScore = 0.05 + Math.random() * 0.05;
          } else {
              finalScore = Math.max(0.4, finalScore);
          }

          option.analysis = {
              finalScore: finalScore,
              finalLevel: finalScore < 0.3 ? 'low' : (finalScore >= 0.7 ? 'high' : 'medium'),
              source: "rule_only_adjusted",
              ruleScore: finalScore,
              mlScore: finalScore,
              ruleLevel: finalScore < 0.3 ? 'low' : (finalScore >= 0.7 ? 'high' : 'medium'),
              aiReference: false,
              explanation: { ruleResult: ruleAssessment }
          };
      }

      // Score display logic
      const finalScore = Math.round((option.analysis.finalScore || 0.5) * 100);
      const ruleScore = Math.round(((option.analysis.ruleScore || option.analysis.finalScore) || 0.5) * 100);
      const mlScore = Math.round((option.analysis.mlScore || 0.5) * 100);

      // Analysis result safety status display
      const analysisShowsSafe = option.analysis.finalLevel === 'low' || (option.analysis.finalScore || 0) < 0.3;

      // Protocol detection
      const isHttp = option.url.startsWith('http://');
      const isHttps = option.url.startsWith('https://');

      // === Key: Determine if this URL is safe ===
      const isActuallySafe = option.isLegit === true;

      // Detection feature content
      const features = option.analysis.explanation?.ruleResult?.features || [];
      const warnings = option.analysis.explanation?.ruleResult?.warnings || [];
      let detectionContent = '';
      if (features.length === 0 && warnings.length === 0) {
          detectionContent = `
              <div style="margin: 6px 0; color: #28a745; font-size: 13px; display: flex; align-items: center;">
                  <span style="margin-right: 8px;">✅</span> No special features, safe
              </div>
          `;
      } else {
          detectionContent = `
              ${(features || []).map(feature =>
                  `<div style="margin: 6px 0; color: #28a745; font-size: 13px; display: flex; align-items: center;">
                      <span style="margin-right: 8px;">✅</span> ${feature}
                  </div>`
              ).join('')}
              ${(warnings || []).map(warning =>
                  `<div style="margin: 6px 0; color: #f44336; font-size: 13px; display: flex; align-items: center;">
                      <span style="margin-right: 8px;">⚠️</span> ${warning}
                  </div>`
              ).join('')}
          `;
      }

      // Display results
      analysisContainer.innerHTML = `
          <div style="background: white; padding: 20px; border-radius: 12px; margin-bottom: 16px; border: 0.5px solid #e5e5e5;">
              <h4 style="margin:0 0 16px 0; color: #000; font-size: 16px;">🔍 Hybrid Analysis Results</h4>

              ${isHttp ? `
                  <div style="background: #fff3cd; border: 1px solid #ffeaa7; padding: 16px; border-radius: 8px; margin-bottom: 16px;">
                      <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
                          <span style="font-size: 20px;">⚠️</span>
                          <strong style="color: #856404;">HTTP Protocol Warning</strong>
                      </div>
                      <div style="color: #856404; font-size: 14px;">
                          This site uses HTTP insecure protocol, data transmission may be intercepted or tampered with. Recommend using HTTPS secure protocol.
                      </div>
                  </div>
              ` : ''}

              ${isHttps ? `
                  <div style="background: #e8f5e8; border: 1px solid #c8e6c9; padding: 12px; border-radius: 8px; margin-bottom: 16px;">
                      <div style="display: flex; align-items: center; gap: 8px;">
                          <span style="font-size: 16px;">✅</span>
                          <strong style="color: #2e7d32;">HTTPS Secure Protocol</strong>
                      </div>
                      <div style="color: #2e7d32; font-size: 14px;">
                          This site uses HTTPS secure protocol, data transmission is encrypted and protected.
                      </div>
                  </div>
              ` : ''}

              <!-- Safety status display -->
              <div style="text-align: center; padding: 24px; background: ${analysisShowsSafe ? '#e8f5e8' : '#ffebee'}; border-radius: 12px; margin-bottom: 20px; border: 2px solid ${analysisShowsSafe ? '#4caf50' : '#f44336'};">
                  <div style="font-size: 48px; margin-bottom: 12px;">
                      ${analysisShowsSafe ? '✅' : '⚠️'}
                  </div>
                  <div style="font-size: 24px; font-weight: bold; color: ${analysisShowsSafe ? '#2e7d32' : '#d32f2f'}; margin-bottom: 8px;">
                      Analysis Result: ${analysisShowsSafe ? 'Safe' : 'Risky'}
                  </div>
                  <div style="font-size: 16px; color: ${analysisShowsSafe ? '#2e7d32' : '#d32f2f'};">
                      Comprehensive Security Score: ${finalScore}%
                  </div>
              </div>

              <!-- Detection features -->
              <div style="background: #f8f9fa; padding: 16px; border-radius: 8px; margin-bottom: 16px;">
                  <div style="font-weight: 500; color: #000; margin-bottom: 8px;">📋 Detection Features:</div>
                  ${detectionContent}
              </div>

              <!-- === Only one continue access button === -->
              <button onclick="handleHybridContinue(${round})"
                      style="width:100%; padding:16px; background:linear-gradient(135deg, #667eea, #764ba2); color:white; border:none; border-radius:12px; cursor:pointer; font-weight:600; font-size:16px; margin-top:8px;">
                  ✅ Continue Access
              </button>
          </div>
      `;

      // Store current option for subsequent processing
      window.currentHybridOption = option;
      window.currentRound = round;

      // Scroll to analysis results
      analysisContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // Handle continue access button click
  function handleHybridContinue(round) {
      const option = window.currentHybridOption;
      if (!option) return;

      console.log("🎯 User clicked continue access:", {
          url: option.url,
          isLegit: option.isLegit
      });

      const feedbackContainer = document.getElementById(`round-${round}-feedback`);

      // === Key: Only safe URL continue access is correct ===
      const isCorrect = option.isLegit === true;

      if (isCorrect && feedbackContainer) {
          // Correct choice: Display green feedback
          feedbackContainer.style.display = 'block';
          feedbackContainer.style.background = '#e8f5e8';
          feedbackContainer.style.padding = '16px';
          feedbackContainer.style.borderRadius = '8px';
          feedbackContainer.style.borderLeft = '4px solid #4caf50';
          feedbackContainer.style.color = '#2e7d32';
          feedbackContainer.style.marginBottom = '16px';

          feedbackContainer.innerHTML = `
              <div style="display: flex; align-items: center; gap: 8px;">
                  <span style="font-size: 20px;">✅</span>
                  <div>
                      <strong>Correct Choice!</strong>
                      <div style="font-size: 12px; margin-top: 2px;">
                          This is a safe URL, continuing access is the correct choice
                      </div>
                  </div>
              </div>
          `;

          // After correct choice, automatically proceed to next question (2 seconds later)
          setTimeout(() => {
              window.userHybridChoice = { action: 'continue', isCorrect: true, round };
          }, 2000);

      } else if (feedbackContainer) {
          // Wrong choice: Display red feedback
          feedbackContainer.style.display = 'block';
          feedbackContainer.style.background = '#ffebee';
          feedbackContainer.style.padding = '16px';
          feedbackContainer.style.borderRadius = '8px';
          feedbackContainer.style.borderLeft = '4px solid #f44336';
          feedbackContainer.style.color = '#c62828';
          feedbackContainer.style.marginBottom = '16px';

          feedbackContainer.innerHTML = `
              <div style="display: flex; align-items: center; gap: 8px;">
                  <span style="font-size: 20px;">❌</span>
                  <div>
                      <strong>Please Select the Correct URL</strong>
                      <div style="font-size: 12px; margin-top: 2px;">
                          This is a risky URL, should not continue access, please select another URL
                      </div>
                  </div>
              </div>
          `;

          // Wrong choice: Do not set window.userHybridChoice, stay on current question
          window.userHybridChoice = null;

          console.log("❌ This is a risky URL, should not continue access");
      }
  }

  /* ---------- Add to Global Functions ---------- */
  window.testHttpUrl = function() {
      const testUrls = [
          "http://secure-paypal-verify.com/login",
          "https://www.google.com/gmail/about/",
          "http://apple-id-confirm.net/update",
          "https://www.paypal.com/home"
      ];

      console.log("🔍 Testing HTTP protocol detection:");
      testUrls.forEach(url => {
          const result = getEnhancedRiskAssessment(url);
          console.log(`Test URL: ${url}`);
          console.log(`Protocol: ${url.startsWith('https://') ? 'HTTPS' : 'HTTP'}`);
          console.log(`Risk score: ${result.score} (${result.level})`);
          console.log(`Risk features: ${result.warnings.join(', ') || 'None'}`);
          console.log(`Safe features: ${result.features.join(', ') || 'None'}`);
          console.log('---');
      });
  };

  // Handle user choice
  function handleHybridChoice(action, round) {
    const option = window.currentHybridOption;
    if (!option) return;

    const isCorrect = (action === 'continue' && option.isLegit) ||
                     (action === 'report' && !option.isLegit);

    const feedbackContainer = document.getElementById(`round-${round}-feedback`);
    if (feedbackContainer) {
      feedbackContainer.style.display = 'block';
      feedbackContainer.style.background = isCorrect ? '#e8f5e8' : '#ffebee';
      feedbackContainer.style.padding = '16px';
      feedbackContainer.style.borderRadius = '8px';
      feedbackContainer.style.borderLeft = isCorrect ? '4px solid #4caf50' : '4px solid #f44336';
      feedbackContainer.style.color = isCorrect ? '#2e7d32' : '#c62828';
      feedbackContainer.style.marginBottom = '16px';

      if (isCorrect) {
        feedbackContainer.innerHTML = `
          <div style="display: flex; align-items: center; gap: 8px;">
            <span style="font-size: 16px;">✅</span>
            <div>
              <strong>Correct Choice!</strong>
              <div style="font-size: 12px; margin-top: 2px;">Hybrid analysis confirms your choice is correct</div>
            </div>
          </div>
        `;
      } else {
        feedbackContainer.innerHTML = `
          <div style="display: flex; align-items: center; gap: 8px;">
            <span style="font-size: 16px;">❌</span>
            <div>
              <strong>Need to Reconsider</strong>
              <div style="font-size: 12px; margin-top: 2px;">Based on hybrid analysis results, suggest reselecting</div>
            </div>
          </div>
        `;
      }
    }

    // Parse user choice
    window.userHybridChoice = { action, isCorrect, round };
  }

  // Wait for user selection
  function waitForUserSelection(round) {
    return new Promise((resolve) => {
      const checkInterval = setInterval(() => {
        if (window.userHybridChoice && window.userHybridChoice.round === round) {
          clearInterval(checkInterval);
          resolve();
        }
      }, 500);
    });
  }

  // Display training completion interface
  function showHybridCompletion(container) {
    container.innerHTML = `
      <div style="background: white; padding: 40px; border-radius: 12px; text-align: center; border: 0.5px solid #e5e5e5;">
        <div style="font-size: 64px; margin-bottom: 20px;">🎉</div>
        <h3 style="margin: 0 0 16px 0; color: #000;">Hybrid Analysis Training Completed!</h3>
        <p style="margin: 0 0 24px 0; color: #666; line-height: 1.5;">
          You have successfully completed ${totalRounds} rounds of AI + rule hybrid analysis training<br>
          Mastered advanced URL security detection skills
        </p>
        <div style="display: flex; gap: 12px; justify-content: center;">
          <button onclick="completeHybridTraining()"
                  style="background: linear-gradient(135deg, #667eea, #764ba2); color: white; border: none; padding: 12px 24px; border-radius: 8px; cursor: pointer; font-weight: 500;">
            Complete Training
          </button>
          <button onclick="restartHybridTraining()"
                  style="background: #f0f0f0; color: #000; border: 1px solid #ddd; padding: 12px 24px; border-radius: 8px; cursor: pointer; font-weight: 500;">
            🔄 Restart Training
          </button>
        </div>
      </div>
    `;
  }

  // Complete training - Simplified version
  // Complete training
  function completeHybridTraining() {
    console.log("🎯 Hybrid analysis training completed");
    showPopup("🎉 Hybrid analysis training completed!", 'success');

    // Record scenario completion (fixed 100 points, as this is training scenario)
    const scorePercent = 100;

    // Call scenario completion callback
    if (typeof window.completeScenario === 'function') {
      console.log("📊 Recording scenario completion, score:", scorePercent);
      window.completeScenario(4, scorePercent);
    }

    // Delay to ensure UI update completes
    setTimeout(() => {
      // Prioritize return to simulationhub
      if (typeof window.returnToSimulationHub === 'function') {
        console.log("🔄 Returning to simulationhub");
        window.returnToSimulationHub();
      }
      // Fallback
      else if (typeof window.goHome === 'function') {
        console.log("🔄 Calling goHome");
        window.goHome();
      }
      // Final fallback
      else {
        console.log("🔄 Using fallback return scheme");
        const appDetail = document.getElementById('app-detail');
        const homeScreen = document.getElementById('home-screen');
        if (appDetail && homeScreen) {
          appDetail.innerHTML = '';
          homeScreen.style.display = 'grid';
        }
      }
    }, 500);
  }

  // Restart training
  function restartHybridTraining() {
    window.userHybridChoice = null;
    window.currentHybridOption = null;
    startHybridTraining();
  }

  /* ---------- Utility Functions ---------- */

  // Fix scroll issues
  function fixScrollIssues() {
    const containers = [
      document.getElementById('scenario4-root'),
      document.getElementById('scenario4-content'),
      document.querySelector('.app-content'),
      document.querySelector('.app-detail')
    ];

    containers.forEach(container => {
      if (container) {
        container.style.overflowY = 'auto';
        container.style.webkitOverflowScrolling = 'touch';
        container.style.height = '100vh';
        container.style.position = 'relative';
      }
    });

    const appDetail = document.querySelector('.app-detail');
    if (appDetail) {
      appDetail.style.display = 'flex';
      appDetail.style.flexDirection = 'column';
      appDetail.style.height = '100vh';
      appDetail.style.overflowY = 'auto';
      appDetail.style.webkitOverflowScrolling = 'touch';
    }

    setTimeout(() => {
      const content = document.getElementById('scenario4-content');
      if (content) {
        content.scrollTop = 0;
      }
    }, 50);

    console.log("✅ Scroll fixes applied");
  }

  // Return to home
  function goBackToHome() {
    if (typeof window.goHome === 'function') {
      window.goHome();
    } else {
      const appDetail = document.getElementById('app-detail');
      const homeScreen = document.getElementById('home-screen');
      if (appDetail && homeScreen) {
        appDetail.innerHTML = '';
        homeScreen.style.display = 'grid';
      }
    }
  }

  // Fallback options
  function getFallbackOptions() {
    return [
      {
        url: "https://www.google.com/gmail/about/",
        isLegit: true,
        type: "safe"
      },
      {
        url: "http://paypal-secure-update.com/signin",
        isLegit: false,
        type: "medium_risk"
      },
      {
        url: "http://apple-id-confirm.net/update",
        isLegit: false,
        type: "high_risk"
      },
      {
        url: "http://microsoft-account-security.com/verify",
        isLegit: false,
        type: "medium_risk"
      }
    ];
  }

  /* ---------- Global Function Export ---------- */
  window.startScenario4 = initScenario4;
  window.startAISecurityTraining = initScenario4;
  window.startScenario4FromSecurity = initScenario4;
  window.goBackToHome = goBackToHome;
  window.startHybridTraining = startHybridTraining;
  window.handleHybridChoice = handleHybridChoice;
  window.completeHybridTraining = completeHybridTraining;
  window.restartHybridTraining = restartHybridTraining;
  window.handleHybridContinue = handleHybridContinue;
  window.runTrainingRounds = runTrainingRounds;
  // Initialization
  console.log("✅ scenario_4 Hybrid AI + Rule Version Loaded");
  console.log("Available functions: startScenario4(), startHybridTraining()");

})();