# Vue CRUD Fullstack

Vue 2 + Element UI + Express 全栈后台管理系统。

## 技术栈

**前端 (client/)**
- Vue 2 + Vue Router + Vuex
- Element UI
- Axios (JWT 认证拦截)

**后端 (server/)**
- Express
- JWT 认证 (jsonwebtoken)
- 内存数据存储

## 快速启动

### 1. 安装依赖

```bash
# 后端
cd server && npm install

# 前端
cd ../client && npm install
```

### 2. 配置环境变量

```bash
cd server
cp .env.example .env
# 按需修改 JWT_SECRET 和 PORT
```

### 3. 启动服务

```bash
# 后端 (端口 3000)
cd server && npm start

# 前端 (端口 8080, 自动代理 /api → 3000)
cd client && npm run serve
```

### 4. 访问

浏览器打开 http://localhost:8080

测试账号: `admin` / `123456`

## 项目结构

```
├── client/                # Vue 2 前端
│   ├── src/
│   │   ├── layout/        # 布局组件
│   │   ├── router/        # 路由 + 导航守卫
│   │   ├── store/         # Vuex 状态管理
│   │   ├── utils/         # Axios 封装 + JWT 工具
│   │   └── views/         # 页面组件
│   └── vue.config.js      # 代理配置
├── server/                # Express 后端
│   ├── middleware/         # JWT 认证中间件
│   ├── routes/            # 路由 (auth, posts, categories)
│   └── data.js            # 内存数据 + CRUD
└── .gitignore
```
