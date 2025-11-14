# 个人博客系统 - Personal Blog System

## 📖 项目概述
这是一个基于 React + Supabase 的现代化个人博客系统，采用前后端分离架构，具有完整的 CRUD 功能和美观的用户界面。

🚀 **在线演示**: [项目部署链接]()

## ✨ 功能特性
- ✅ **文章管理**: 文章的发布、编辑、删除和查看
- ✅ **分类管理**: 文章分类的创建和管理
- ✅ **响应式设计**: 适配桌面端和移动端
- ✅ **RESTful API**: 遵循RESTful设计原则
- ✅ **实时预览**: 文章内容实时预览
- ✅ **用户界面**: 现代化的UI设计，支持深色模式
- ✅ **性能优化**: 快速加载和流畅体验

## 🛠️ 技术栈

### 前端技术
- **React 18** - 现代化前端框架
- **Vite** - 快速构建工具
- **Tailwind CSS** - 实用优先的CSS框架
- **React Router** - 客户端路由

### 后端技术
- **Supabase** - 开源BaaS平台
- **PostgreSQL** - 关系型数据库
- **RESTful API** - 标准API设计

### 部署平台
- **Netlify** - 静态网站托管
- **Vercel** - 备选部署平台

## 📊 开发进度
- ✅ 项目结构搭建
- ✅ 数据库设计（Supabase）
- ✅ 前端页面开发（3个独立页面）
- ✅ API接口实现
- ✅ 本地测试
- 🔄 Netlify部署

## 数据库设计
### 数据表结构
1. **users** - 用户表
2. **posts** - 文章表  
3. **categories** - 分类表

## 开发进度
- ✅ 项目结构搭建
- ✅ 数据库设计（Supabase）
- ✅ 前端页面开发（3个独立页面）
- ✅ API接口实现
- 🔄 本地测试
- 🔄 Netlify部署

## 项目结构
```
├── src/
│   ├── components/          # 公共组件
│   │   └── Navbar.jsx      # 导航栏
│   ├── pages/              # 页面组件
│   │   ├── Home.jsx        # 首页 - 文章列表
│   │   ├── PostDetail.jsx  # 文章详情页
│   │   └── Admin.jsx       # 管理页面
│   ├── api/                # API接口
│   │   └── blogApi.js      # 博客相关API
│   └── lib/                # 工具库
│       └── supabase.js     # Supabase客户端
├── Supabase初始化SQL.sql   # 数据库初始化脚本
├── 部署指南.md             # 详细部署说明
└── package.json           # 项目依赖
```

## 快速开始

### 1. 环境准备
```bash
# 安装依赖
npm install

# 复制环境变量文件
cp .env.example .env
```

### 2. Supabase配置
1. 访问 [supabase.com](https://supabase.com) 注册账号
2. 创建新项目
3. 在SQL编辑器中运行 `Supabase初始化SQL.sql`
4. 获取项目URL和Anon Key，填入 `.env` 文件

### 3. 本地运行
```bash
npm run dev
```

### 4. 部署到Netlify
1. 将代码推送到GitHub仓库
2. 在Netlify中连接GitHub仓库
3. 配置构建命令：`npm run build`
4. 设置环境变量

## API接口（RESTful风格）

### 文章相关接口
```javascript
// 获取文章列表（带分页）
GET /api/v1/posts?pageNum=1&pageSize=10

// 获取单个文章
GET /api/v1/posts/{id}

// 创建文章
POST /api/v1/posts

// 更新文章
PUT /api/v1/posts/{id}

// 删除文章
DELETE /api/v1/posts/{id}
```

### 响应格式
```json
{
  "success": true,
  "code": 200,
  "message": "操作成功",
  "data": { ... },
  "timestamp": 1672531200000
}
```

## 页面功能

### 首页 (/)
- 文章列表展示
- 分页浏览
- 文章预览

### 文章详情页 (/posts/:id)
- 完整文章内容显示
- 编辑和删除功能
- 返回首页导航

### 管理页面 (/admin)
- 文章发布表单
- 文章列表管理
- 编辑和删除操作

## 提交要求
- ✅ 至少3个独立页面
- ✅ Supabase中至少3张数据表
- ✅ Netlify部署链接
- ✅ 完整的RESTful API设计
- ✅ 响应式界面设计

## 开发时间安排
- **第1天**: Supabase设置和数据库设计
- **第2-3天**: 前端页面开发
- **第4天**: API集成和功能测试
- **第5天**: 部署到Netlify和优化

## 相关文档
- [部署指南.md](./部署指南.md) - 详细部署说明
- [Supabase初始化SQL.sql](./Supabase初始化SQL.sql) - 数据库脚本

## 许可证
MIT License