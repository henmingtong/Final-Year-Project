package com.example.phishinganalysis

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.runtime.Composable

@Composable
fun LoginScreen(urlAnalyzer: URLAnalyzer) {
    var username by remember { mutableStateOf("") }
    var password by remember { mutableStateOf("") }
    var analysisResult by remember { mutableStateOf("") }

    Box(
        modifier = Modifier
            .fillMaxSize()
            .background(
                Brush.horizontalGradient(
                    colors = listOf(Color(0xFF4FACFE), Color(0xFF00F2FE))
                )
            ),
        contentAlignment = Alignment.Center
    ) {
        Column(
            modifier = Modifier
                .widthIn(max = 400.dp)
                .background(Color.White, RoundedCornerShape(15.dp))
                .padding(30.dp),
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            Text("Welcome", fontSize = 28.sp, color = Color(0xFF333333))
            Spacer(modifier = Modifier.height(10.dp))
            Text("Please log in to continue", fontSize = 16.sp, color = Color(0xFF666666))
            Spacer(modifier = Modifier.height(20.dp))

            OutlinedTextField(
                value = username,
                onValueChange = { username = it },
                label = { Text("Username") },
                modifier = Modifier.fillMaxWidth()
            )

            Spacer(modifier = Modifier.height(8.dp))

            OutlinedTextField(
                value = password,
                onValueChange = { password = it },
                label = { Text("Password") },
                visualTransformation = PasswordVisualTransformation(),
                modifier = Modifier.fillMaxWidth()
            )

            Spacer(modifier = Modifier.height(16.dp))

            Button(
                onClick = {
                    // 模拟 URL 分析
                    val fakeUrl = "https://example.com/login?user=$username"
                    analysisResult = urlAnalyzer.analyzeUrl(fakeUrl)
                },
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(8.dp)
            ) {
                Text("Log In")
            }

            Spacer(modifier = Modifier.height(20.dp))

            if (analysisResult.isNotEmpty()) {
                Text(
                    text = "Analysis Result: $analysisResult",
                    color = Color.Red,
                    fontSize = 16.sp
                )
            }

            Spacer(modifier = Modifier.height(10.dp))

            Text(
                text = "Don't have an account? Sign up here",
                color = Color(0xFF4FACFE),
                fontSize = 14.sp
            )
        }
    }
}

