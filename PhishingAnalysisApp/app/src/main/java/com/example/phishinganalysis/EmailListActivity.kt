package com.example.phishinganalysisapp

import android.content.Intent
import android.os.Bundle
import android.util.Log
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import androidx.recyclerview.widget.LinearLayoutManager
import androidx.recyclerview.widget.RecyclerView
import com.google.android.gms.auth.GoogleAuthUtil
import com.google.android.gms.auth.api.signin.GoogleSignIn
import com.google.android.gms.auth.api.signin.GoogleSignInAccount
import com.google.android.gms.auth.api.signin.GoogleSignInClient
import com.google.android.gms.auth.api.signin.GoogleSignInOptions
import com.google.android.gms.common.api.Scope
import com.google.android.gms.common.api.ApiException
import com.google.android.gms.tasks.Task
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import retrofit2.*
import retrofit2.converter.gson.GsonConverterFactory

class EmailListActivity : AppCompatActivity(), EmailAdapter.OnEmailClickListener {

    private lateinit var rvEmailList: RecyclerView
    private lateinit var adapter: EmailAdapter
    private lateinit var googleSignInClient: GoogleSignInClient
    private val RC_SIGN_IN = 1001

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_email_list)

        rvEmailList = findViewById(R.id.rvEmailList)
        rvEmailList.layoutManager = LinearLayoutManager(this)
        adapter = EmailAdapter(emptyList(), this)
        rvEmailList.adapter = adapter

        val gso = GoogleSignInOptions.Builder(GoogleSignInOptions.DEFAULT_SIGN_IN)
            .requestEmail()
            .requestScopes(Scope("https://www.googleapis.com/auth/gmail.readonly"))
            .build()

        googleSignInClient = GoogleSignIn.getClient(this, gso)

        val account = GoogleSignIn.getLastSignedInAccount(this)
        if (account != null) {
            getAccessToken(account)
        } else {
            val signInIntent = googleSignInClient.signInIntent
            startActivityForResult(signInIntent, RC_SIGN_IN)
        }
    }

    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        super.onActivityResult(requestCode, resultCode, data)
        if (requestCode == RC_SIGN_IN) {
            val task: Task<GoogleSignInAccount> = GoogleSignIn.getSignedInAccountFromIntent(data)
            try {
                val account = task.getResult(ApiException::class.java)
                if (account != null) getAccessToken(account)
            } catch (e: ApiException) {
                Log.e("GoogleSignIn", "Sign-in failed", e)
                Toast.makeText(this, "Google Sign-In failed", Toast.LENGTH_SHORT).show()
            }
        }
    }

    private fun getAccessToken(account: GoogleSignInAccount) {
        val acct = account.account
        if (acct == null) {
            Toast.makeText(this, "Account is null", Toast.LENGTH_SHORT).show()
            return
        }

        CoroutineScope(Dispatchers.IO).launch {
            try {
                val scope = "oauth2:https://www.googleapis.com/auth/gmail.readonly"
                val token = GoogleAuthUtil.getToken(this@EmailListActivity, acct, scope)
                withContext(Dispatchers.Main) {
                    fetchUnreadEmails(token)
                }
            } catch (e: Exception) {
                Log.e("GmailToken", "Failed to get token", e)
                withContext(Dispatchers.Main) {
                    Toast.makeText(this@EmailListActivity, "Failed to get access token", Toast.LENGTH_SHORT).show()
                }
            }
        }
    }

    private fun fetchUnreadEmails(accessToken: String) {
        val retrofit = Retrofit.Builder()
            .baseUrl("https://gmail.googleapis.com/")
            .addConverterFactory(GsonConverterFactory.create())
            .build()
        val gmailApi = retrofit.create(GmailApi::class.java)
        val call = gmailApi.listMessages("Bearer $accessToken")
        call.enqueue(object : Callback<GmailListResponse> {
            override fun onResponse(call: Call<GmailListResponse>, response: Response<GmailListResponse>) {
                if (response.isSuccessful) {
                    val messages: List<RawGmailMessage> = response.body()?.messages ?: emptyList()
                    adapter.updateEmails(messages)
                    if (messages.isEmpty()) Toast.makeText(this@EmailListActivity, "无未读邮件", Toast.LENGTH_SHORT).show()
                } else {
                    Log.e("GmailAPI", "Error: ${response.errorBody()?.string()}")
                    Toast.makeText(this@EmailListActivity, "加载失败", Toast.LENGTH_SHORT).show()
                }
            }

            override fun onFailure(call: Call<GmailListResponse>, t: Throwable) {
                Log.e("GmailAPI", "Failed", t)
                Toast.makeText(this@EmailListActivity, "加载失败", Toast.LENGTH_SHORT).show()
            }
        })
    }

    override fun onEmailClick(messageId: String) {
        val intent = Intent(this, EmailDetailActivity::class.java)
        intent.putExtra("MESSAGE_ID", messageId)
        startActivity(intent)
    }
}
