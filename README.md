# Markdown ↔ HTML 双向转换工具

一个功能强大的 Markdown 和 HTML 双向转换工具，支持富文本编辑和实时预览。

## 功能特性

### 🔄 双向转换
- **Markdown → HTML**: 将 Markdown 语法转换为标准的 HTML
- **HTML → Markdown**: 将 HTML 代码转换回 Markdown 格式
- **富文本编辑**: 所见即所得的富文本编辑体验

### 📝 编辑模式
1. **Markdown 模式**: 使用 Markdown 语法编写内容
2. **HTML 模式**: 直接编写 HTML 代码
3. **富文本模式**: WYSIWYG 可视化编辑器

### ✨ 核心功能
- **实时预览**: 编辑时自动更新预览区域
- **双向同步**: 模式切换时自动转换内容格式
- **富文本工具栏**: 支持加粗、斜体、标题、列表、链接、图片等
- **一键复制**: 快速复制当前内容
- **文件下载**: 导出为 Markdown (.md) 或 HTML (.html) 文件
- **字符统计**: 实时显示字数和词数统计
- **响应式设计**: 完美适配桌面和移动设备

## 快速开始

### 安装使用
由于本项目使用纯前端技术栈，无需任何后端服务：

1. 克隆或下载项目
2. 在浏览器中打开 `index.html` 文件
3. 开始使用！

### 技术栈
- **核心**: 原生 JavaScript（ES6+）
- **Markdown 解析**: marked.js
- **HTML 转 Markdown**: Turndown.js
- **样式**: CSS3（Flexbox + Grid）

## 使用说明

### 模式切换
点击顶部的模式按钮（Markdown / HTML / 富文本）切换编辑模式：
- 切换时会自动转换内容格式
- 保持编辑状态不丢失

### Markdown 模式
支持标准 Markdown 语法：
```markdown
# 一级标题
## 二级标题

**粗体** 和 *斜体*

- 无序列表项
  - 嵌套列表项

1. 有序列表项
2. 第二项

> 引用文本

[链接文字](https://example.com)

![图片描述](https://example.com/image.jpg)

`行内代码`

\`\`\`javascript
// 代码块
function hello() {
    console.log("Hello World!");
}
\`\`\`

---
分隔线
```

### HTML 模式
直接编写 HTML 代码，所有 HTML 标签都支持：
```html
<h1>HTML 标题</h1>
<p><strong>粗体</strong> 和 <em>斜体</em></p>
<ul>
    <li>列表项</li>
</ul>
<a href="https://example.com">链接</a>
```

### 富文本模式
使用可视化工具栏进行编辑：
- **B**: 加粗文本
- **I**: 斜体文本
- **U**: 下划线
- **S**: 删除线
- **H1/H2/H3**: 设置标题级别
- **列表**: 创建有序或无序列表
- **❝**: 插入引用
- **🔗**: 插入链接
- **🖼️**: 插入图片
- **—**: 插入分隔线
- **对齐**: 左对齐、居中、右对齐

### 导出功能
- **复制**: 将当前内容复制到剪贴板
- **下载**: 下载为 .md 或 .html 文件（根据当前模式）
- **清空**: 清除所有编辑内容

## 项目结构

```
.
├── index.html          # 主页面文件
├── css/
│   └── style.css       # 样式文件
├── js/
│   └── app.js          # 核心逻辑
└── README.md           # 项目说明
```

## 浏览器兼容性

- ✅ Chrome / Edge (推荐)
- ✅ Firefox
- ✅ Safari
- ✅ Opera

需要支持 ES6 和现代浏览器 API。

## 开发

### 本地开发
由于是纯静态项目，可以直接用浏览器打开 `index.html`。

如需本地服务器：
```bash
# 使用 Python
python -m http.server 8000

# 使用 Node.js (http-server)
npx http-server

# 使用 PHP
php -S localhost:8000
```

### 添加新功能
核心逻辑在 `js/app.js` 中，状态管理使用简单的对象：
```javascript
const state = {
    mode: 'markdown',  // 当前编辑模式
    content: '',       // 编辑器内容
    isSyncing: false   // 是否正在同步
};
```

## 贡献

欢迎提交 Issue 和 Pull Request！

## 许可证

MIT License

---

**享受写作！** 📝✨
