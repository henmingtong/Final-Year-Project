package com.example.phishinganalysisapp

import android.os.Bundle
import android.util.Log
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import org.tensorflow.lite.Interpreter
import org.tensorflow.lite.support.common.FileUtil
import java.nio.ByteBuffer
import java.nio.ByteOrder

class cincai : ComponentActivity() {

    private lateinit var tflite: Interpreter

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        // 尝试加载模型（确保 phishing_model.tflite 在 app/src/main/assets/ 下）
        try {
            val modelBuffer = FileUtil.loadMappedFile(this, "phishing_model.tflite")
            tflite = Interpreter(modelBuffer)
            Log.d("TFLite", "模型已成功加载")
        } catch (e: Exception) {
            Log.e("TFLite", "加载模型失败: ${e.message}", e)
        }

        setContent {
            MaterialTheme {
                PhishingDetectorUI { url ->
                    // 当用户按下检测按钮，这里会调用推理并返回 string 结果
                    runInference(url)
                }
            }
        }
    }

    private fun runInference(url: String): String {
        if (!::tflite.isInitialized) {
            return "模型未加载"
        }

        try {
            // 1) 直接用模型输入信息（我们之前看到模型输入是 [1,703]）
            val inputSize = 703
            val inputBuffer = ByteBuffer.allocateDirect(4 * inputSize).order(ByteOrder.nativeOrder())

            // 临时的特征生成（把 URL 简单映射为同一值填满）
            val featureValue = ((url.hashCode() % 100) / 100.0f)
            for (i in 0 until inputSize) {
                inputBuffer.putFloat(featureValue)
            }
            inputBuffer.rewind()

            // 2) 输出缓冲区（模型输出 [1,1] FLOAT32）
            val outputBuffer = ByteBuffer.allocateDirect(4).order(ByteOrder.nativeOrder())

            // 3) 推理（在主线程简短示例可以接受，但生产请放到后台线程）
            tflite.run(inputBuffer, outputBuffer)
            outputBuffer.rewind()
            val prediction = outputBuffer.float

            Log.d("TFLite", "检测结果(float) = $prediction")

            return if (prediction > 0.5f) {
                "⚠️ Phishing (prob=${"%.3f".format(prediction)})"
            } else {
                "✅ Safe (prob=${"%.3f".format(1 - prediction)})"
            }
        } catch (e: Exception) {
            Log.e("TFLite", "推理发生异常: ${e.message}", e)
            return "推理失败"
        }
    }

    override fun onDestroy() {
        super.onDestroy()
        if (::tflite.isInitialized) {
            tflite.close()
            Log.d("TFLite", "Interpreter closed")
        }
    }
}

@Composable
fun PhishingDetectorUI(onDetect: (String) -> String) {
    var url by remember { mutableStateOf("") }
    var result by remember { mutableStateOf("") }
    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        OutlinedTextField(
            value = url,
            onValueChange = { url = it },
            label = { Text("输入 URL") },
            modifier = Modifier.fillMaxWidth()
        )
        Button(
            onClick = {
                result = onDetect(url)
            },
            modifier = Modifier.fillMaxWidth()
        ) {
            Text("检测 URL")
        }
        if (result.isNotEmpty()) {
            Text(text = "检测结果: $result", style = MaterialTheme.typography.bodyLarge)
        }
    }
}
