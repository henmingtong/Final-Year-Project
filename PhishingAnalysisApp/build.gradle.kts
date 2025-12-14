// 项目根目录的 build.gradle.kts
buildscript {
    repositories {
        google()
        mavenCentral()
        maven("https://chaquo.com/maven") // Chaquopy 官方仓库
    }
    val kotlin_version = "2.0.20"
    dependencies {
        classpath("org.jetbrains.kotlin:kotlin-gradle-plugin:$kotlin_version")
        classpath(libs.gradle)

    }
}

plugins {
    id("com.android.application") version "8.11.1" apply false
    id("com.android.library") version "8.11.1" apply false
    id("org.jetbrains.kotlin.android") version "2.0.20" apply false
    id("org.jetbrains.kotlin.plugin.compose") version "2.0.20" apply false

}
