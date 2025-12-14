package com.example.phishinganalysisapp

import android.util.Log
import android.view.accessibility.AccessibilityEvent
import android.view.accessibility.AccessibilityNodeInfo
import android.widget.Toast
import android.accessibilityservice.AccessibilityService

class UrlAccessibilityService : AccessibilityService() {

    override fun onAccessibilityEvent(event: AccessibilityEvent?) {
        if (event?.source != null) {
            scanNode(event.source!!)
        }
    }

    override fun onInterrupt() {}

    private fun scanNode(node: AccessibilityNodeInfo) {

        val text = node.text?.toString() ?: ""

        // 正则匹配 URL
        val urlRegex =
            "(https?://[a-zA-Z0-9./?=_-]+)".toRegex()

        val foundUrls = urlRegex.findAll(text).map { it.value }.toList()

        if (foundUrls.isNotEmpty()) {
            for (url in foundUrls) {
                Log.d("URL_DETECT", "发现 URL: $url")
                Toast.makeText(this, "发现链接：$url", Toast.LENGTH_SHORT).show()

                // 👉 在这里调用你的 TFLite 模型
                // classifyUrl(url)
            }
        }

        // 遍历子节点
        for (i in 0 until node.childCount) {
            val child = node.getChild(i)
            if (child != null) scanNode(child)
        }
    }
}
