# SnapDOM vs modern-screenshot

**特性比较，待验证**

| 特性                                  | SnapDOM                   | modern-screenshot |
| ------------------------------------- | ------------------------- | ----------------- |
| **Shadow DOM**                        | ✅ 完全支持               | ✅ 支持           |
| **Web Components**                    | ✅ 完全支持               | ⚠️ 部分支持       |
| **伪元素 (::before/::after)**         | ✅ 完全支持               | ❌ 不支持         |
| **::first-letter 伪元素**             | ✅ 支持                   | ❌ 不支持         |
| **CSS 阴影**                          | ✅ 完美渲染               | ⚠️ 基础支持       |
| **背景图片内联**                      | ✅ 自动内联               | ✅ 支持           |
| **字体内联**                          | ✅ 完整支持（含图标字体） | ⚠️ 有限支持       |
| **SVG 输出**                          | ✅ 原生支持               | ❌ 不支持         |
| **PNG/JPG/WebP**                      | ✅ 支持                   | ✅ 支持           |
| **Canvas 输出**                       | ✅ 支持                   | ✅ 支持           |
| **元素排除 (data-capture="exclude")** | ✅ 支持                   | ❌ 不支持         |
| **占位符替换**                        | ✅ 支持                   | ❌ 不支持         |
| **预缓存机制**                        | ✅ 高级缓存               | ✅ 基础缓存       |
| **Iframe 支持**                       | ❌ 不支持                 | ❌ 不支持         |
| **CORS 图片**                         | ⚠️ 需配置                 | ⚠️ 需配置         |

## 本地开发

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 构建生产版本
pnpm build

# 预览生产构建
pnpm preview

# 运行 ESLint 检查
pnpm lint
```

## GitHub Pages 部署（推荐）

本项目已配置 GitHub Actions 自动部署到 GitHub Pages。

### 配置步骤

1. **Fork 或创建仓库**
   - 将代码推送到 GitHub 仓库

2. **启用 GitHub Pages**
   - 进入仓库 **Settings** → **Pages**
   - **Source** 选择 **GitHub Actions**

3. **自动部署**
   - 每次推送到 `main` 分支会自动触发部署
   - 部署完成后可通过 `https://<username>.github.io/demo-snap-dom/` 访问

### 手动触发部署

在 GitHub 仓库页面：
- 进入 **Actions** 标签
- 选择 **Deploy to GitHub Pages** 工作流
- 点击 **Run workflow**

### PR 构建检查

所有 Pull Request 都会自动运行构建检查，确保代码质量。

## Docker 部署

### 方式一：使用 Docker Compose（推荐）

```bash
# 构建并启动容器
docker-compose up -d

# 访问 http://localhost:8080
```

### 方式二：使用 Docker 命令

```bash
# 构建镜像
docker build -t demo-snap-dom .

# 运行容器
docker run -d -p 8080:80 --name demo-snap-dom demo-snap-dom

# 访问 http://localhost:8080
```

### 常用 Docker 命令

```bash
# 查看运行中的容器
docker ps

# 查看容器日志
docker logs demo-snap-dom

# 停止容器
docker stop demo-snap-dom

# 删除容器
docker rm demo-snap-dom

# 删除镜像
docker rmi demo-snap-dom
```

## 项目结构

```
demo-snap-dom/
├── src/
│   ├── components/
│   │   ├── ControlPanel.jsx    # 截图控制面板
│   │   ├── ControlPanel.css    # 控制面板样式
│   │   ├── TestPage.jsx        # 测试页面（包含各种组件）
│   │   ├── TestPage.css        # 测试页面样式
│   │   └── TestPage.module.css # CSS Module 示例
│   ├── App.jsx                 # 应用入口
│   ├── main.jsx                # 主入口
│   ├── theme.js                # Ant Design 主题配置
│   └── index.css               # 全局样式
├── Dockerfile                  # Docker 构建配置
├── docker-compose.yml          # Docker Compose 配置
├── nginx.conf                  # Nginx 配置
├── .dockerignore               # Docker 忽略文件
├── vite.config.js              # Vite 配置
└── package.json                # 项目依赖
```

## 功能说明

本项目用于全面测试 **SnapDOM** 与 **modern-screenshot** 的各项特性对比，包含：

1. **样式方案对比**：CSS Module、antd-style
2. **Ant Design v5 组件**：Button、Icon、Badge、Tag、Progress、Input、Select、Table、Tree、Modal、Drawer 等
3. **CSS 特性**：阴影、伪元素、变换、动画、渐变、Clip-Path
4. **SVG 图形**：渐变、滤镜、动画
5. **Web Components**：Shadow DOM 组件
6. **Canvas 元素**：静态绘图
7. **复杂布局**：绝对定位、z-index、Flexbox、Grid

## 主题配置

- 主色调：`#49b9ad`
- 信息色：`#49b9ad`
- 圆角：`2px`
- 模式：浅色模式
