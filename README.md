# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## 开发记录
- 先从最核心的原型开始：
  - 专辑列表
  - 专辑详情
  - 播放器相关（播放控制、列队管理）

- 基础模型
  - 古典乐所有的播放单位都对应到 movement

数据库建模
album
id | title

recording
id | work_id

recording_ablum
recording_id | ablum_id | (recording_id, album_id)

recording_performer
recording_id | performer_id | role | (recording_id, performer_id, role)

performer
id | name

rmovement
id | recording_id | title

work
id | composer_id | title

composer
id | name

/albums
id: 1
title: "Beethoven: Symphonies Nos. 5 & 6"

/album/:id
id(以下数据结构省略 id)
title
recordings[]:
  work:
    composer:
      name
    title
    movements[]:
      title
  performers:
    conductor:
      name
    orchestra:
      name
    soloist:
      name
    singer:
      name
    

音频文件（分轨）:
/rmovement/:rmovement_id/audio

后端先采用 Node.js + Express + SQLite（better-sqlite3），不引入 ORM，先搭出最小可用架构。
仿照AMC官网全栈实现了的古典乐音乐Webapp，还原了AMC官网的几乎全部功能。
完善的播放器功能实现 播放控制、列队管理、播放模式等
完善的古典乐数据库建模（作品、作曲家、录音、曲目、专辑、歌单、演奏者、角色等）和相关的各种查询和操作
主页、浏览页、资料库模块、收藏模块、歌单管理、全局搜索、音乐播放器
仿照Tanstack Query从0实现基本的前端缓存系统、请求封装、播放器等核心功能
后端使用SQLite和原生SQL语句进行数据库操作、JWT登录验证
对其中业务逻辑混乱的做出了个人调整：菜单栏的资料库、收藏、创建的歌单分为独立模块而非全部放在资料库中；单独建立了recording表。
