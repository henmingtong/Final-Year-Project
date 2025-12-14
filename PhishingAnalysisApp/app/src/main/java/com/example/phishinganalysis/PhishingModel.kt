package com.example.phishinganalysis

import android.content.Context
import org.tensorflow.lite.Interpreter
import java.io.FileInputStream
import java.nio.MappedByteBuffer
import java.nio.channels.FileChannel

class PhishingModel(context: Context) {

    private var tflite: Interpreter

    init {
        tflite = Interpreter(loadModelFile(context, "ml/phishing_model.tflite"))
    }

    private fun loadModelFile(context: Context, filename: String): MappedByteBuffer {
        val fileDescriptor = context.assets.openFd(filename)
        val inputStream = FileInputStream(fileDescriptor.fileDescriptor)
        val fileChannel = inputStream.channel
        val startOffset = fileDescriptor.startOffset
        val declaredLength = fileDescriptor.declaredLength
        return fileChannel.map(FileChannel.MapMode.READ_ONLY, startOffset, declaredLength)
    }

    // 输入 FloatArray，输出 FloatArray
    fun predict(input: FloatArray): FloatArray {
        val output = FloatArray(2)  // 你的模型是二分类
        tflite.run(input, output)
        return output
    }
}