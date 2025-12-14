package com.example.phishinganalysisapp

import android.os.Bundle
import android.util.Log
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Toast
import androidx.activity.ComponentActivity
import org.tensorflow.lite.Interpreter
import java.io.FileInputStream
import java.nio.MappedByteBuffer
import java.nio.channels.FileChannel
import kotlin.concurrent.thread

class MainActivity : ComponentActivity() {

    private val TAG = "WEB_TFLITE"
    private val MODEL_NAME = "phishing_model.tflite"

    private lateinit var webView: WebView
    private var interpreter: Interpreter? = null

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        webView = WebView(this)
        setContentView(webView)

        // Basic WebView settings
        webView.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            allowFileAccess = true
            allowContentAccess = true
            allowFileAccessFromFileURLs = true
            allowUniversalAccessFromFileURLs = true
        }
        // Inject JS interface
        webView.addJavascriptInterface(AndroidInterface(), "AndroidInterface")

        webView.webChromeClient = object : WebChromeClient() {
            override fun onConsoleMessage(consoleMessage: android.webkit.ConsoleMessage): Boolean {
                Log.i("WEBVIEW_CONSOLE", "${consoleMessage.message()} -- ${consoleMessage.sourceId()}:${consoleMessage.lineNumber()}")
                return true
            }
        }

        webView.webViewClient = WebViewClient()

        // Initialize Interpreter in the background (notify frontend after completion)
        thread {
            try {
                val modelBuf = loadModelFile(MODEL_NAME)
                interpreter = Interpreter(modelBuf)
                Log.i(TAG, "✅ Model initialized successfully")

                // Notify frontend JS: model is ready
                runOnUiThread {
                    webView.evaluateJavascript("window.onModelReady && window.onModelReady()", null)
                }
            } catch (e: Exception) {
                Log.e(TAG, "❌ Model initialization failed: ${e.message}", e)
            }
        }

        // Load case4.html (can be changed to assets/case4.html)
        webView.loadUrl("file:///android_asset/main_task.html")

        Toast.makeText(this, "Loading AI model, please wait...", Toast.LENGTH_SHORT).show()
    }

    override fun onDestroy() {
        super.onDestroy()
        try {
            interpreter?.close()
        } catch (ignored: Exception) {}
    }

    // Simple feature extractor (example)
    private fun extractFeaturesFromUrl(url: String): FloatArray {
        val features = FloatArray(703) { 0f }
        features[0] = url.length.toFloat()
        features[1] = url.count { it.isDigit() }.toFloat()
        features[2] = url.count { it == '.' }.toFloat()
        features[3] = if (url.startsWith("https://", true)) 1f else 0f
        features[4] = url.count { it == '-' }.toFloat()
        features[5] = url.count { it == '@' }.toFloat()
        features[6] = url.count { it == '?' }.toFloat()
        features[7] = url.count { it == '%' }.toFloat()
        features[8] = url.count { it == '/' }.toFloat()
        features[9] = url.count { it.isLetter() }.toFloat()
        return features
    }

    private fun runModelOnFeatures(features: FloatArray): Float? {
        val interp = interpreter ?: run {
            Log.e(TAG, "❌ Interpreter not initialized yet")
            return null
        }

        return try {
            // Get model input/output structure
            val inputTensor = interp.getInputTensor(0)
            val inputShape = inputTensor.shape()
            Log.i(TAG, "📥 Input structure: ${inputShape.contentToString()} type=${inputTensor.dataType()}")

            val outputTensor = interp.getOutputTensor(0)
            val outputShape = outputTensor.shape()
            Log.i(TAG, "📊 Output structure: ${outputShape.contentToString()} type=${outputTensor.dataType()}")

            // Dynamically create input container
            val inputObj: Any = when (inputShape.size) {
                1 -> FloatArray(inputShape[0]) { idx -> features.getOrElse(idx) { 0f } }
                2 -> Array(inputShape[0]) { i -> FloatArray(inputShape[1]) { j -> features.getOrElse(j) { 0f } } }
                3 -> Array(inputShape[0]) { i -> Array(inputShape[1]) { j -> FloatArray(inputShape[2]) { k -> features.getOrElse(k) { 0f } } } }
                else -> throw IllegalArgumentException("❌ Unsupported input shape: ${inputShape.contentToString()}")
            }

            // Dynamic output container
            val output = Array(outputShape[0].coerceAtLeast(1)) {
                FloatArray(outputShape.getOrElse(1) { 1 })
            }

            // Run the model
            interp.run(inputObj, output)

            val score = output[0][0]
            Log.i(TAG, "✅ Model inference successful, score = $score")
            score
        } catch (e: Exception) {
            Log.e(TAG, "❌ Model execution error: ${e.message}", e)
            null
        }
    }




    inner class AndroidInterface {
        @JavascriptInterface
        fun classifyUrl(url: String): String {
            Log.i(TAG, "JS requests URL analysis: $url")

            val interp = interpreter ?: return "{\"error\":\"interpreter_not_ready\"}"
            val features = extractFeaturesFromUrl(url)
            val score = runModelOnFeatures(features) ?: return "{\"error\":\"run_failed\"}"

            return "{\"score\":$score}"
        }
    }

    private fun loadModelFile(fileName: String): MappedByteBuffer {
        val afd = assets.openFd(fileName)
        val input = FileInputStream(afd.fileDescriptor)
        val channel = input.channel
        return channel.map(FileChannel.MapMode.READ_ONLY, afd.startOffset, afd.declaredLength)
    }
}
