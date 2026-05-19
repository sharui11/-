# 🎓 校园课程表智能体

一个基于 Node.js + MongoDB 的校园课程表智能管理系统，提供可视化课程表展示和课程管理功能。

## ✨ 功能特点

- 📅 **可视化课程表**：以时间表形式直观展示一周课程安排
- ➕ **课程管理**：支持添加、编辑、删除课程
- 🎨 **自定义颜色**：每门课程可设置不同颜色区分
- 📝 **完整信息**：课程名、教师、地点、时间、周次、学分
- 📱 **响应式设计**：完美适配移动端和桌面端

## � 界面预览

![课程表主界面](assets/screenshot.png)

**界面特点**：
- 左侧显示时间轴，支持 12 个时间段
- 右侧展示周一至周日的课程安排
- 底部课程列表支持快速查看和操作
- 添加/编辑课程弹窗支持完整信息录入

## �🛠️ 技术栈

| 分类 | 技术 | 版本 |
| :--- | :--- | :--- |
| 后端 | Node.js | ^18.x |
| 框架 | Express | ^4.18.x |
| 数据库 | MongoDB | ^8.1.x |
| 前端 | HTML5 + CSS3 + JavaScript | - |
| 图标 | Font Awesome | ^6.4.x |

## 📁 项目结构

```
course-schedule-agent/
├── backend/                    # 后端服务
│   ├── config/                 # 配置文件
│   │   ├── database.js         # 数据库配置
│   │   └── db.js               # 数据库连接
│   ├── models/                 # 数据模型
│   │   └── Course.js           # 课程模型
│   ├── routes/                 # API 路由
│   │   └── courses.js          # 课程相关 API
│   ├── .env                    # 环境变量
│   ├── package.json            # 依赖配置
│   └── server.js               # 服务器入口
├── frontend/                   # 前端页面
│   ├── index.html              # 主页面
│   ├── script.js               # 客户端逻辑
│   └── style.css               # 样式文件
├── start.bat                   # Windows 一键启动脚本
└── README.md                   # 项目说明
```

## 🚀 快速开始

### 前置条件

确保你的系统已安装以下软件：
- **Node.js** (推荐 LTS 版本)
- **MongoDB** (本地数据库或 MongoDB Atlas)

### 安装步骤

1. **克隆项目**
```bash
git clone <repository-url>
cd course-schedule-agent
```

2. **安装依赖**
```bash
cd backend
npm install
```

3. **配置环境变量**

编辑 `backend/.env` 文件：
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/course_schedule
```

4. **启动服务**

方法一：使用一键启动脚本（Windows）
```bash
.\start.bat
```

方法二：手动启动
```bash
cd backend
npm start
```

5. **访问应用**

打开浏览器访问前端页面：
```
frontend/index.html
```

## 🔌 API 接口

| 方法 | 路径 | 描述 |
| :--- | :--- | :--- |
| GET | `/api/courses` | 获取所有课程 |
| GET | `/api/courses/:id` | 获取单个课程 |
| POST | `/api/courses` | 添加新课程 |
| PUT | `/api/courses/:id` | 更新课程信息 |
| DELETE | `/api/courses/:id` | 删除课程 |

## 📋 课程数据结构

```json
{
  "name": "高等数学",
  "teacher": "张教授",
  "location": "教学楼A-301",
  "day": 1,
  "startTime": "08:00",
  "endTime": "09:40",
  "weekRange": "1-16周",
  "credits": 4,
  "color": "#4CAF50"
}
```

## 🎯 使用说明

1. **添加课程**：点击「添加课程」按钮，填写课程详细信息
2. **编辑课程**：点击课程卡片或课程块进行编辑修改
3. **删除课程**：在课程卡片中点击删除按钮确认删除
4. **查看课程表**：顶部时间表实时展示本周课程安排

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

**开发团队** ✨