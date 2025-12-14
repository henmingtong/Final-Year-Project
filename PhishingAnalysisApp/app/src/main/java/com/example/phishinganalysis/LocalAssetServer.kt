package com.example.phishinganalysisapp

import fi.iki.elonen.NanoHTTPD
import android.content.Context
import java.io.ByteArrayOutputStream
import java.io.InputStream

class LocalAssetServer(private val context: Context, port: Int = 8080) : NanoHTTPD(port) {

    override fun serve(session: IHTTPSession): Response {

        val uri = session.uri // e.g. "/phishing_model.tflite"
        try {
            val path = if (uri.startsWith("/")) uri.substring(1) else uri
            // 取 assets 根目录下的文件或子目录
            val input: InputStream = context.assets.open(path)
            val baos = ByteArrayOutputStream()
            val buffer = ByteArray(8192)
            var read = input.read(buffer)
            while (read != -1) {
                baos.write(buffer, 0, read)
                read = input.read(buffer)
            }
            input.close()
            val bytes = baos.toByteArray()
            // 返回二进制流，Content-Type 用 application/octet-stream 或合适类型
            val resp = newFixedLengthResponse(Response.Status.OK, "application/octet-stream", bytes.inputStream(), bytes.size.toLong())
            // 设置 CORS header（以防）
            resp.addHeader("Access-Control-Allow-Origin", "*")
            return resp
        } catch (e: Exception) {
            val msg = "Not Found: $uri"
            val resp = newFixedLengthResponse(Response.Status.NOT_FOUND, "text/plain", msg)
            resp.addHeader("Access-Control-Allow-Origin", "*")
            return resp
        }
    }
}
