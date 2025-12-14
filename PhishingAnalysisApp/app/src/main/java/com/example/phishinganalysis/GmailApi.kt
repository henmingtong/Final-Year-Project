package com.example.phishinganalysisapp

import retrofit2.Call
import retrofit2.http.GET
import retrofit2.http.Header
import retrofit2.http.Query

data class GmailListResponse(val messages: List<RawGmailMessage>?)
data class GmailMessage(val id: String, val threadId: String)

interface GmailApi {
    @GET("gmail/v1/users/me/messages")
    fun listMessages(
        @Header("Authorization") auth: String,
        @Query("q") query: String = "is:unread"
    ): Call<GmailListResponse>
}
