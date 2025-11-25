package com.user

import android.app.Activity
import android.content.Context
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod

class ScreenLockModule(private val reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    override fun getName() = "ScreenLock"

    @ReactMethod
    fun startLock() {
        val activity: Activity? = currentActivity
        activity?.startLockTask()
    }

    @ReactMethod
    fun stopLock() {
        val activity: Activity? = currentActivity
        activity?.stopLockTask()
    }
}
