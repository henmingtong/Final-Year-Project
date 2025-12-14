package com.example.phishinganalysisapp

data class RawGmailMessage(
    val id: String = "",
    val snippet: String? = null,
    val from: String? = null
)
