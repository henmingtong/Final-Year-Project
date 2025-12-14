package com.example.phishinganalysis;

import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.database.Cursor;
import android.database.sqlite.SQLiteDatabase;
import android.database.sqlite.SQLiteOpenHelper;
import android.os.Bundle;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import androidx.activity.ComponentActivity;

import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.Random;

public class MainActivity extends ComponentActivity {

    private WebView webView;
    private DBHelper dbHelper;
    private SharedPreferences session;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        session = getSharedPreferences("session", MODE_PRIVATE);
        dbHelper = new DBHelper(this);

        webView = new WebView(this);
        webView.getSettings().setJavaScriptEnabled(true);

        // 保持在 WebView 内部加载
        webView.setWebViewClient(new WebViewClient());

        setContentView(webView);

        // 默认打开登录页
        loadPage("file:///android_asset/index.html");
    }

    // 封装页面加载
    private void loadPage(String url) {
        webView.loadUrl(url);
    }

    // 登录逻辑 (替代 Flask /login POST)
    public boolean login(String username, String password) {
        String hashedPassword = sha256(password);

        SQLiteDatabase db = dbHelper.getReadableDatabase();
        Cursor cursor = db.rawQuery("SELECT * FROM user WHERE username=? AND password_hash=?",
                new String[]{username, hashedPassword});

        boolean success = cursor.moveToFirst();
        cursor.close();
        db.close();

        if (success) {
            session.edit().putString("username", username).apply();
        }
        return success;
    }

    // 注册逻辑
    public boolean register(String username, String email, String password) {
        String hashedPassword = sha256(password);

        try {
            SQLiteDatabase db = dbHelper.getWritableDatabase();
            db.execSQL("INSERT INTO user (username, email, password_hash) VALUES (?, ?, ?)",
                    new Object[]{username, email, hashedPassword});
            db.close();
            return true;
        } catch (Exception e) {
            return false;
        }
    }

    // 登出
    public void logout() {
        session.edit().remove("username").apply();
        loadPage("file:///android_asset/index.html");
    }

    // 模拟 OTP
    public int generateOtp() {
        Random rand = new Random();
        int otp = 100000 + rand.nextInt(900000);
        session.edit().putInt("otp", otp).apply();
        return otp;
    }

    // 验证 OTP
    public boolean verifyOtp(int inputOtp) {
        int savedOtp = session.getInt("otp", -1);
        return savedOtp == inputOtp;
    }

    // SHA256 加密
    private String sha256(String base) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hash = digest.digest(base.getBytes());
            StringBuilder hexString = new StringBuilder();
            for (byte b : hash) {
                String hex = Integer.toHexString(0xff & b);
                if (hex.length() == 1) hexString.append('0');
                hexString.append(hex);
            }
            return hexString.toString();
        } catch (NoSuchAlgorithmException ex) {
            throw new RuntimeException(ex);
        }
    }

    // SQLite 数据库管理
    static class DBHelper extends SQLiteOpenHelper {
        private static final String DB_NAME = "FYP.db";
        private static final int DB_VERSION = 1;

        public DBHelper(Context context) {
            super(context, DB_NAME, null, DB_VERSION);
        }

        @Override
        public void onCreate(SQLiteDatabase db) {
            db.execSQL("CREATE TABLE IF NOT EXISTS user (" +
                    "id INTEGER PRIMARY KEY AUTOINCREMENT," +
                    "username TEXT UNIQUE," +
                    "password_hash TEXT NOT NULL," +
                    "email TEXT UNIQUE)");
        }

        @Override
        public void onUpgrade(SQLiteDatabase db, int oldVersion, int newVersion) {
            db.execSQL("DROP TABLE IF EXISTS user");
            onCreate(db);
        }
    }
}
