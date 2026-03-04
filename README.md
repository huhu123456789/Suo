# 专注应用 - Android App 构建指南

## 📱 项目简介

专注应用是一款帮助用户远离手机干扰、提升专注力的工具类应用。

### 核心功能
- ⏰ **快速锁定** - 设置专注时长，锁定手机
- 📅 **定时锁定** - 设置定时任务，自动锁定
- 🛡️ **白名单管理** - 锁定时仍可使用必要应用
- 🔑 **权限管理** - 管理应用所需权限
- 📊 **专注统计** - 记录专注时长，见证成长

## 🛠️ 技术栈

- **前端框架**: React 18 + TypeScript
- **构建工具**: Vite 6
- **UI 框架**: Tailwind CSS 4 + shadcn/ui
- **动画库**: Framer Motion
- **混合方案**: Capacitor 6
- **目标平台**: Android 15 (API 35)
- **适配系统**: 小米 HyperOS 3.0

## 📦 环境要求

### 必需
- Node.js 18+ 
- npm 或 pnpm
- Android Studio Arctic Fox+
- JDK 17+

### 可选（iOS）
- Xcode 15+
- macOS

## 🚀 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 开发模式

```bash
# Web 开发
npm run dev

# Android 开发（需连接设备或启动模拟器）
npm run build
npx cap sync android
npx cap run android
```

### 3. 构建 Android App

```bash
# 构建 Web 资源
npm run build

# 同步到 Android 项目
npx cap sync android

# 使用 Android Studio 打开
npx cap open android
```

### 4. 生成 APK

在 Android Studio 中：
1. 点击 `Build` → `Build Bundle(s) / APK(s)` → `Build APK(s)`
2. APK 文件位于 `android/app/build/outputs/apk/debug/app-debug.apk`

### 5. 生成签名 Release APK

#### 5.1 创建签名密钥库

```bash
keytool -genkey -v -keystore focus-app.keystore -alias focus-app -keyalg RSA -keysize 2048 -validity 10000
```

#### 5.2 配置签名

编辑 `android/app/build.gradle`：

```gradle
android {
    ...
    signingConfigs {
        release {
            storeFile file("focus-app.keystore")
            storePassword "你的密码"
            keyAlias "focus-app"
            keyPassword "你的密码"
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
            minifyEnabled true
            proguardFiles getDefaultProguardFile('proguard-android.txt'), 'proguard-rules.pro'
        }
    }
}
```

#### 5.3 构建 Release APK

在 Android Studio 中：
1. 点击 `Build` → `Generate Signed Bundle / APK`
2. 选择 APK，点击 Next
3. 选择 release 构建类型
4. 点击 Finish

## ⚙️ 配置说明

### Capacitor 配置

编辑 `capacitor.config.ts`：

```typescript
{
  appId: 'com.focus.app',  // 修改为你的应用 ID
  appName: '专注应用',      // 应用名称
  webDir: 'dist',          // Web 资源目录
  ...
}
```

### Android 配置

#### 修改应用 ID
编辑 `android/app/build.gradle`：

```gradle
defaultConfig {
    applicationId "com.yourcompany.focus"
    ...
}
```

#### 修改版本号
```gradle
defaultConfig {
    versionCode 2      // 每次发布递增
    versionName "1.1"  // 显示给用户的版本
}
```

### 权限说明

已在 `AndroidManifest.xml` 中配置以下权限：

- `INTERNET` - 网络访问
- `DISABLE_KEYGUARD` - 禁用锁屏
- `WAKE_LOCK` - 保持屏幕常亮
- `BIND_ACCESSIBILITY_SERVICE` - 无障碍服务（安卓 15）
- `PACKAGE_USAGE_STATS` - 应用使用统计
- `SYSTEM_ALERT_WINDOW` - 悬浮窗权限（小米 HyperOS）
- `POST_NOTIFICATIONS` - 发送通知（安卓 13+）

## 📱 小米 HyperOS 3.0 特殊适配

### 1. 自启动管理

小米系统默认禁止应用自启动，需要：
1. 打开手机管家 → 应用管理 → 权限 → 自启动管理
2. 找到"专注应用"，开启自启动

### 2. 省电策略

小米系统可能会杀后台，需要：
1. 打开设置 → 省电与电池 → 应用智能省电
2. 找到"专注应用"，设置为"无限制"

### 3. 锁屏清理

防止锁屏后被清理：
1. 打开多任务界面
2. 长按"专注应用"
3. 点击锁图标，锁定应用

### 4. 无障碍服务

安卓 15 对无障碍服务有严格限制：
1. 打开设置 → 更多设置 → 无障碍 → 已下载的服务
2. 找到"专注应用"，开启服务
3. 授予必要权限

## 🎨 图标和资源

### 生成应用图标

使用 [Icon Generator](https://icon.kitchen/) 生成全套图标：
1. 上传 512x512 的原始图标
2. 选择 Android 风格
3. 下载生成的图标包
4. 替换 `android/app/src/main/res/` 中的图标

### 启动屏

编辑 `android/app/src/main/res/drawable/ic_splash.xml` 自定义启动屏。

## 🐛 常见问题

### 1. 构建失败

```bash
# 清理缓存
cd android
./gradlew clean
cd ..
npx cap sync android
```

### 2. 白屏问题

检查：
- Web 资源是否正确同步到 `android/app/src/main/assets/public`
- 路径配置是否正确（`base: './'`）

### 3. 权限被拒绝

安卓 15 需要动态申请权限，在代码中添加：

```typescript
import { Permissions } from '@capacitor/permissions';

await Permissions.request({
  permissions: ['NOTIFICATIONS', 'ACCESSIBILITY'],
});
```

### 4. 小米系统杀后台

- 引导用户将应用加入白名单
- 使用前台服务保持运行
- 申请忽略电池优化

## 📤 发布到应用商店

### 华为应用市场
1. 准备软件著作权
2. 隐私政策文档
3. 在 AppGallery Connect 创建应用
4. 上传 AAB 或 APK

### 小米应用商店
1. 开发者认证
2. 隐私政策
3. 在小米开放平台创建应用
4. 上传 APK

### Google Play
1. 创建 Google Play 开发者账号
2. 在 Play Console 创建应用
3. 填写应用信息
4. 上传 AAB 文件

## 📝 更新日志

### v1.0.0
- ✅ 初始版本发布
- ✅ 基础锁定功能
- ✅ 白名单管理
- ✅ 权限管理
- ✅ 专注统计
- ✅ 适配安卓 15
- ✅ 适配小米 HyperOS 3.0

## 📄 许可证

MIT License

## 👥 联系方式

- Email: support@example.com
- GitHub: github.com/yourusername/focus-app

---

**祝你使用愉快！保持专注，提高效率！** 🎯
