# 贡献指南 / Contributing Guide

## 如何创建新项目 / How to Create a New Project

如果您想将本地项目上传到 GitHub 并创建新项目，请按照以下步骤操作：

If you want to upload a local project to GitHub and create a new project, follow these steps:

### 1. 在 GitHub 上创建新仓库 / Create a New Repository on GitHub

1. 访问 [GitHub](https://github.com) 并登录
2. 点击右上角的 "+" 按钮，选择 "New repository"
3. 填写仓库名称（例如：document-formatter）
4. 选择公开或私有
5. 不要勾选 "Initialize this repository with a README"（如果您已有本地项目）
6. 点击 "Create repository"

### 2. 初始化本地 Git 仓库 / Initialize Local Git Repository

在您的本地项目目录中打开命令行（例如：D:\dve\document-formatter）：

Open a command line in your local project directory (e.g., D:\dve\document-formatter):

```bash
# 初始化 Git 仓库 / Initialize Git repository
git init

# 添加所有文件 / Add all files
git add .

# 创建第一个提交 / Create first commit
git commit -m "Initial commit"

# 添加远程仓库 / Add remote repository
git remote add origin https://github.com/YOUR_USERNAME/document-formatter.git

# 推送代码 / Push code
git branch -M main
git push -u origin main
```

**注意 / Note**: 将 `YOUR_USERNAME` 替换为您的 GitHub 用户名。

### 3. 验证上传 / Verify Upload

访问您的 GitHub 仓库页面，确认代码已成功上传。

Visit your GitHub repository page to confirm the code has been uploaded successfully.

## 如何为本项目做贡献 / How to Contribute to This Project

如果您想为 excel-convert-tool 项目做贡献：

If you want to contribute to the excel-convert-tool project:

### 1. Fork 项目 / Fork the Project

点击项目页面右上角的 "Fork" 按钮。

Click the "Fork" button in the top right of the project page.

### 2. 克隆您的 Fork / Clone Your Fork

```bash
git clone https://github.com/YOUR_USERNAME/excel-convert-tool.git
cd excel-convert-tool
```

### 3. 创建新分支 / Create a New Branch

```bash
git checkout -b feature/your-feature-name
```

### 4. 安装依赖 / Install Dependencies

```bash
npm install
```

### 5. 开发和测试 / Develop and Test

```bash
# 启动开发服务器 / Start development server
npm run dev

# 构建项目 / Build project
npm run build
```

### 6. 提交更改 / Commit Changes

```bash
git add .
git commit -m "描述您的更改 / Describe your changes"
git push origin feature/your-feature-name
```

### 7. 创建 Pull Request / Create a Pull Request

访问您的 Fork 页面，点击 "Pull Request" 按钮。

Visit your fork page and click the "Pull Request" button.

## 开发指南 / Development Guidelines

### 项目结构 / Project Structure

```
excel-convert-tool/
├── src/                  # 源代码 / Source code
│   ├── App.tsx          # 主应用组件 / Main app component
│   ├── CodeViewer.tsx   # 代码查看器 / Code viewer
│   └── ...
├── electron/            # Electron 相关代码 / Electron code
├── public/              # 静态资源 / Static assets
└── package.json         # 项目配置 / Project config
```

### 代码规范 / Code Standards

- 使用 TypeScript
- 遵循现有的代码风格
- 添加必要的注释
- 确保代码通过 ESLint 检查

### 测试 / Testing

在提交 PR 之前，请确保：

Before submitting a PR, ensure:

- 代码可以正常构建 / Code builds successfully
- 应用可以正常运行 / Application runs correctly
- 没有 TypeScript 错误 / No TypeScript errors

## 需要帮助？ / Need Help?

如果您有任何问题，请：

If you have any questions:

- 创建一个 Issue 描述您的问题 / Create an issue describing your problem
- 查看现有的 Issues 和 Pull Requests / Check existing issues and pull requests
- 参考项目的 README.md / Refer to the project's README.md

## 常见问题 / FAQ

### Q: 如何将本地项目上传到 GitHub？

A: 请参考本文档的"如何创建新项目"部分。关键步骤是：
1. 在 GitHub 上创建新仓库
2. 在本地项目中初始化 Git
3. 添加远程仓库并推送

### Q: How do I upload a local project to GitHub?

A: Please refer to the "How to Create a New Project" section in this document. Key steps are:
1. Create a new repository on GitHub
2. Initialize Git in your local project
3. Add the remote repository and push

### Q: 这个项目是做什么的？

A: 这是一个 Excel 数据转换工具，使用 Electron 和 React 构建，可以帮助用户转换和处理 Excel 数据。

### Q: What does this project do?

A: This is an Excel data conversion tool built with Electron and React that helps users convert and process Excel data.
