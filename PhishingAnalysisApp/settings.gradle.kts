pluginManagement {
    repositories {
        google()
        mavenCentral()
        gradlePluginPortal()
        maven("https://chaquo.com/maven")
    }

    plugins {
        // 统一 Kotlin 版本为 2.0.20
        id("org.jetbrains.kotlin.android") version "2.0.20"
        id("org.jetbrains.kotlin.jvm") version "2.0.20"
    }
}

dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
    }
    versionCatalogs {
        create("libs") {
            library("nanohttpd", "org.nanohttpd", "nanohttpd").version("2.3.1")
        }
    }
}

rootProject.name = "PhishingAnalysisApp"
include(":app")
