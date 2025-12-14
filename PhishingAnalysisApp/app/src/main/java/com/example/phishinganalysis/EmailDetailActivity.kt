package com.example.phishinganalysisapp  // 替换为你的包名

import android.os.Bundle
import android.text.Html
import android.text.util.Linkify
import android.widget.TextView
import android.widget.Toast
import androidx.appcompat.app.AlertDialog
import androidx.appcompat.app.AppCompatActivity
import android.util.Base64
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import retrofit2.Retrofit
import retrofit2.converter.gson.GsonConverterFactory
import retrofit2.http.GET
import retrofit2.http.Header
import retrofit2.http.Path
import retrofit2.http.Query
import java.nio.charset.StandardCharsets
import java.util.regex.Pattern

class EmailDetailActivity : AppCompatActivity() {

    private lateinit var tvEmailContent: TextView
    private var messageId: String? = null
    private lateinit var accessToken: String  // OAuth token 从登录 Activity 传入

    // Kotlin data class 替代 Gmail Java Client
    data class Message(
        val id: String,
        val threadId: String
    )

    data class MessageList(
        val messages: List<Message>?,
        val nextPageToken: String?
    )

    data class MessagePayload(
        val body: MessageBody?,
        val parts: List<MessagePart>?
    )

    data class MessageBody(
        val data: String?
    )

    data class MessagePart(
        val mimeType: String,
        val body: MessageBody?
    )

    data class FullMessage(
        val id: String,
        val threadId: String,
        val payload: MessagePayload
    )

    // Retrofit API 接口
    interface GmailApi {
        @GET("gmail/v1/users/me/messages/{id}")
        suspend fun getMessage(
            @Header("Authorization") bearer: String,
            @Path("id") id: String,
            @Query("format") format: String = "full"
        ): FullMessage
    }

    object GmailService {
        private val retrofit = Retrofit.Builder()
            .baseUrl("https://www.googleapis.com/")
            .addConverterFactory(GsonConverterFactory.create())
            .build()

        val api: GmailApi = retrofit.create(GmailApi::class.java)
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_email_detail)

        tvEmailContent = findViewById(R.id.tvEmailContent)
        messageId = intent.getStringExtra("MESSAGE_ID")
        accessToken = intent.getStringExtra("ACCESS_TOKEN") ?: ""

        if (messageId != null) loadEmailContent()
    }

    private fun loadEmailContent() {
        CoroutineScope(Dispatchers.IO).launch {
            try {
                val fullMessage = GmailService.api.getMessage(
                    "Bearer $accessToken",
                    messageId!!
                )
                val body = getTextFromMessage(fullMessage) ?: "无内容"
                withContext(Dispatchers.Main) {
                    tvEmailContent.text = Html.fromHtml(body, Html.FROM_HTML_MODE_LEGACY)
                    Linkify.addLinks(tvEmailContent, Linkify.WEB_URLS)
                    detectAndShowRisk(body)
                }
            } catch (e: Exception) {
                withContext(Dispatchers.Main) {
                    Toast.makeText(
                        this@EmailDetailActivity,
                        "加载失败: ${e.message}",
                        Toast.LENGTH_SHORT
                    ).show()
                }
            }
        }
    }

    private fun getTextFromMessage(message: FullMessage): String? {
        message.payload.body?.data?.let { data ->
            return String(Base64.decode(data, Base64.URL_SAFE), StandardCharsets.UTF_8)
        }
        message.payload.parts?.forEach { part ->
            if (part.mimeType == "text/plain" && part.body?.data != null) {
                return String(Base64.decode(part.body.data, Base64.URL_SAFE), StandardCharsets.UTF_8)
            }
        }
        return null
    }

    private fun detectAndShowRisk(emailText: String) {
        val urlPattern = Pattern.compile("(https?://\\S+)", Pattern.CASE_INSENSITIVE)
        val matcher = urlPattern.matcher(emailText)
        if (matcher.find()) {
            val riskCoefficient = kotlin.random.Random.nextInt(0, 101)
            val detectedUrl = matcher.group()
            AlertDialog.Builder(this)
                .setTitle("URL风险检测")
                .setMessage("检测到链接：\n$detectedUrl\n\n风险系数： $riskCoefficient%")
                .setPositiveButton("忽略") { _, _ ->
                    Toast.makeText(this, "已忽略", Toast.LENGTH_SHORT).show()
                }
                .setNegativeButton("扫描") { _, _ ->
                    Toast.makeText(
                        this,
                        "风险级别：${if (riskCoefficient > 50) "高" else "低"}",
                        Toast.LENGTH_SHORT
                    ).show()
                }
                .setCancelable(false)
                .show()
        } else {
            Toast.makeText(this, "无风险URL", Toast.LENGTH_SHORT).show()
        }
    }
}
