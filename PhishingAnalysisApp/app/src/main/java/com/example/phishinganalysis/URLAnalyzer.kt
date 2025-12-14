package com.example.phishinganalysis  // 正确的包名

import java.util.regex.Pattern

class URLAnalyzer {

    fun setup() {
        println("URL Analyzer initialized successfully")
    }

    fun analyzeUrl(url: String): Map<String, Any> {
        val result = mutableMapOf<String, Any>()

        val isSuspicious = checkSuspiciousPatterns(url)
        val confidence = calculateConfidence(url)
        val reasons = getSuspiciousReasons(url)

        result["is_phishing"] = isSuspicious
        result["confidence"] = confidence
        result["reasons"] = reasons
        result["url"] = url
        result["analysis_time"] = System.currentTimeMillis()
        result["safe"] = !isSuspicious && confidence > 0.6

        return result
    }

    private fun checkSuspiciousPatterns(url: String): Boolean {
        if (url.isBlank()) return false

        val lowerUrl = url.lowercase()

        // 检查逻辑...
        if (url.length > 100) return true

        val ipPattern = Pattern.compile("\\b\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\b")
        if (ipPattern.matcher(url).find()) return true

        val suspiciousKeywords = arrayOf(
            "login", "signin", "account", "verify", "security",
            "update", "confirm", "banking", "paypal", "ebay", "amazon",
            "facebook", "google", "apple", "microsoft", "password"
        )

        if (suspiciousKeywords.any { lowerUrl.contains(it) }) return true
        if (url.contains("@") || url.contains("--") || url.contains("_")) return true

        return false
    }

    private fun calculateConfidence(url: String): Double {
        // 置信度计算逻辑...
        var confidence = 0.5

        val lowerUrl = url.lowercase()
        if (lowerUrl.startsWith("https://")) confidence += 0.2
        if (url.length < 30) confidence += 0.1

        if (url.length > 80) confidence -= 0.2
        if (url.contains("@")) confidence -= 0.3

        return confidence.coerceIn(0.0, 1.0)
    }

    private fun getSuspiciousReasons(url: String): List<String> {
        val reasons = mutableListOf<String>()
        val lowerUrl = url.lowercase()

        if (url.length > 100) reasons.add("URL过长")
        val ipPattern = Pattern.compile("\\b\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\b")
        if (ipPattern.matcher(url).find()) reasons.add("使用IP地址而不是域名")
        if (url.contains("@")) reasons.add("包含特殊字符@")
        if (!lowerUrl.startsWith("https://")) reasons.add("未使用HTTPS")

        return reasons
    }
}