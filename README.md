# FGO 召唤模拟器

一个精美的 Fate/Grand Order (FGO) 召唤模拟器网页应用。

![预览](预览图链接) <!-- 如果有预览图可以添加 -->

## ✨ 功能特点

- 🎰 **多种召唤池**：剧情常驻、各类限定卡池
- 📊 **真实概率**：严格按照 FGO 官方概率设置
- 🎨 **精美立绘**：自动从 Atlas Academy 获取官方高清立绘
- ⭐ **完整星级**：支持 1-5 星所有稀有度
- 🎬 **召唤动画**：华丽的召唤演出效果
- 📝 **召唤记录**：自动保存历史记录
- 💎 **圣晶石系统**：可自由增加圣晶石数量
- 📱 **响应式设计**：完美支持手机和电脑

## 🚀 快速开始

### 在线访问（推荐）
部署到 GitHub Pages 后，可直接访问：
**https://你的用户名.github.io/FGO-Gacha-Simulator**

### 本地运行

#### Windows 用户
直接双击运行 `启动模拟器.bat`

#### macOS / Linux 用户
```bash
chmod +x 启动模拟器.sh
./启动模拟器.sh
```

#### 手动启动
```bash
# 使用 Python
python -m http.server 3000

# 或使用 PHP
php -S localhost:3000

# 或使用 Node.js
npx http-server -p 3000
```

然后在浏览器打开 http://localhost:3000

详细说明请查看 [运行说明.txt](运行说明.txt)

## 📖 使用指南

### 基本操作
- **单抽**：消耗 3 圣晶石进行一次召唤
- **十连**：消耗 30 圣晶石进行十次召唤（含保底）
- **增加圣晶石**：点击圣晶石旁边的 "+10" 或 "+100" 按钮

### 卡池切换
- 在右侧面板选择不同的召唤池
- 每个卡池有不同的概率提升从者

### 设置调整
- 点击右上角设置图标可自定义：
  - 各星级概率
  - 十连保底开关
  - 五星保底（每 N 抽必出五星）
  - 召唤动画开关
  - 五星特写开关

## 🛠️ 技术栈

- **前端**：纯 HTML5 + CSS3 + JavaScript（原生）
- **无框架**：不依赖任何前端框架或库
- **无后端**：完全前端实现
- **数据源**：Atlas Academy API

## 📦 部署到 GitHub Pages

1. Fork 或克隆此仓库
2. 进入仓库 Settings → Pages
3. Source 选择 `Deploy from a branch`
4. Branch 选择 `main`，folder 选择 `/ (root)`
5. 点击 Save，等待部署完成
6. 访问生成的网址

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## ⚠️ 免责声明

- 本项目仅供学习和娱乐使用
- FGO 及其所有相关角色、图像均为 Aniplex 和 TYPE-MOON 的版权作品
- 请支持正版游戏

## 📄 许可证

MIT License

---

**Made with ❤️ for FGO fans**
