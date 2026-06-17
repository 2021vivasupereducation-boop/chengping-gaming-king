# Agent Brief: F1 SEJ KSSM Online Quiz Game

## 项目目标

建立一个有趣、容易分享给学生玩的 Form 1 Sejarah KSSM 在线问答游戏。老师可以把网站链接 send 给学生，学生打开后可以自己玩；老师之后可以看到学生的数据，例如分数、完成时间、答题记录、弱项主题和排行榜。

这个项目要适合中一学生，内容根据 KSSM Sejarah Tingkatan 1 标准设计，玩法要有游戏感，不只是普通 quiz。

## 目标用户

- 老师：创建或管理题目、分享链接、查看学生表现数据。
- 学生：无需复杂注册，打开链接后输入名字和班级就能开始玩。
- 学校/班级：可以用作课堂活动、复习、课后练习或小比赛。

## 核心体验

1. 老师打开网站后台。
2. 老师选择或创建一个 F1 Sejarah KSSM quiz game。
3. 系统生成一个分享链接。
4. 老师把链接发给学生。
5. 学生打开链接，输入姓名、班级或代号。
6. 学生进入游戏关卡式问答。
7. 学生完成后看到分数、等级、鼓励语和复习建议。
8. 老师后台看到所有学生的数据。

## 游戏主题

建议主题：`Misi Sejarah F1`

学生像历史探险员一样完成任务。每个主题是一关，每答对题目可以获得 XP、徽章或星星。

### 游戏风格

- 活泼但不要太幼稚。
- 适合 13 岁学生。
- 可以使用地图、时间线、任务卡、徽章、倒计时、combo 分数。
- 支持 Bahasa Melayu 题目，因为 KSSM Sejarah 一般以 BM 学习。
- 界面说明可以支持中文老师使用，但学生游戏内容建议以 BM 为主。

## KSSM Sejarah Tingkatan 1 内容范围

题库应按 KSSM 主题分类。初版可以覆盖以下范围：

- Pengenalan Ilmu Sejarah
- Zaman Air Batu
- Zaman Prasejarah
- Tamadun Awal Dunia
- Tamadun Awal Asia Tenggara
- Peningkatan Tamadun Yunani dan Rom
- Peningkatan Tamadun India dan China
- Tamadun Islam dan Sumbangannya

每个主题应有：

- 事实型题目
- 理解型题目
- 应用型题目
- KBAT 简单思考题
- 图片/地图/时间线题目，后续版本加入

## 玩法设计

### 基本模式

- 每局 10 至 20 题。
- 每题 4 个选择答案。
- 答对得分，答错显示正确答案和简短解释。
- 每题可设倒计时，例如 20 秒。
- 完成后显示总分、正确率、用时、等级。

### 游戏化机制

- XP 分数：答对加 XP，快速答对有 bonus。
- Streak：连续答对获得 combo。
- Badge：完成主题、满分、进步表现可获得徽章。
- Level：Beginner Historian, Time Explorer, Sejarah Hero 等。
- Leaderboard：按班级显示排行榜。
- Review Mode：结束后显示错题和复习建议。

### 学生体验要求

- 学生打开链接后可以立刻玩。
- 不需要 email 注册。
- 输入姓名、班级、学校或老师给的 game code 即可。
- 手机和电脑都能玩。
- 页面加载要快。
- 按钮要大，适合手机点击。
- 每题反馈要简短有趣。

## 老师数据后台

老师需要看到：

- 学生姓名
- 班级
- 分数
- 正确率
- 完成时间
- 用时
- 每题答案
- 每题是否答对
- 学生弱项主题
- 班级平均分
- 排行榜
- 题目正确率统计
- 可导出 CSV 或 Excel

### 老师仪表板页面

建议页面：

- Overview：班级整体表现
- Students：每个学生成绩列表
- Questions：每题正确率与常见错误
- Topics：KSSM 主题掌握度
- Export：下载成绩资料

## 数据字段建议

### Student Session

- session_id
- game_id
- student_name
- class_name
- school_name
- started_at
- completed_at
- total_score
- total_questions
- correct_count
- accuracy
- time_spent_seconds

### Answer Record

- answer_id
- session_id
- question_id
- selected_option
- correct_option
- is_correct
- time_taken_seconds
- topic
- difficulty

### Question

- question_id
- topic
- standard_reference
- difficulty
- question_text
- option_a
- option_b
- option_c
- option_d
- correct_option
- explanation

## 技术建议

如果要快速建立可上线的网站，建议使用：

- Frontend：React + Vite 或 Next.js
- Styling：Tailwind CSS
- Backend / Database：Supabase
- Hosting：Vercel 或 Netlify
- Database Tables：games, questions, student_sessions, answers
- Export：CSV download

原因：

- 学生只需要 link 就可以玩。
- 老师可以实时看到数据。
- Supabase 有数据库和简单权限管理。
- Vercel/Netlify 容易部署和分享链接。

## MVP 第一版功能

第一版先完成这些：

1. 学生输入姓名和班级。
2. 学生开始 F1 Sejarah quiz。
3. 系统随机出 10 题。
4. 每题显示 4 个选项。
5. 答题后显示对错和解释。
6. 完成后显示分数和等级。
7. 答题数据保存到数据库。
8. 老师后台可查看学生成绩表。
9. 老师可下载 CSV。

## 第二版功能

- 老师可自己新增题目。
- 每个 KSSM topic 可独立开 game。
- 班级 game code。
- 徽章系统。
- 学生排行榜。
- 错题重玩。
- 图片题、地图题、时间线题。
- 多语言界面：BM / 中文老师后台。

## 页面结构

### `/`

学生入口页：

- 游戏标题
- 姓名输入
- 班级输入
- 开始按钮

### `/play/:gameId`

学生游戏页：

- 当前题号
- 题目
- 选项按钮
- 倒计时
- 分数
- 答题反馈

### `/result/:sessionId`

学生结果页：

- 总分
- 等级
- 正确率
- 用时
- 错题复习

### `/teacher`

老师后台：

- 总览数据
- 学生成绩列表
- 排行榜
- 主题弱项
- CSV 下载按钮

## UI 设计方向

- 主题：历史探险、时间旅行、任务闯关。
- 颜色：深蓝、金色、白色、少量红色强调。
- 字体：清楚易读。
- 手机优先设计。
- 不要让页面像考试系统，要像小游戏。
- 不要太多文字解释，学生要一看就知道点哪里。

## 示例题目

### Question 1

Topic: Pengenalan Ilmu Sejarah  
Difficulty: Easy  
Question: Apakah maksud sejarah?  

A. Cerita rekaan tentang masa depan  
B. Peristiwa yang benar-benar berlaku pada masa lalu  
C. Kajian tentang cuaca  
D. Senarai nama tokoh sahaja  

Correct Answer: B  
Explanation: Sejarah ialah peristiwa yang benar-benar berlaku pada masa lalu dan dikaji berdasarkan sumber.

### Question 2

Topic: Zaman Prasejarah  
Difficulty: Medium  
Question: Mengapakah manusia prasejarah tinggal berhampiran sungai?  

A. Untuk mendapatkan makanan dan air  
B. Untuk membina istana besar  
C. Untuk mengelakkan semua haiwan  
D. Untuk menjalankan perdagangan moden  

Correct Answer: A  
Explanation: Sungai membekalkan air, makanan dan memudahkan kehidupan harian manusia prasejarah.

### Question 3

Topic: Tamadun Awal Dunia  
Difficulty: Medium  
Question: Apakah ciri utama kemunculan tamadun awal?  

A. Kehidupan berpindah-randah sepanjang masa  
B. Pembentukan bandar, sistem tulisan dan pengkhususan kerja  
C. Tiada pemimpin dan tiada peraturan  
D. Semua masyarakat tinggal di gua sahaja  

Correct Answer: B  
Explanation: Tamadun awal berkembang dengan bandar, tulisan, pemerintahan, agama dan pengkhususan kerja.

## Development Tasks

### Setup

- Create project with React + Vite or Next.js.
- Add Tailwind CSS.
- Set up Supabase project.
- Create database schema.
- Add seed questions for F1 Sejarah KSSM.

### Student Game

- Build student landing page.
- Build quiz engine.
- Add timer and scoring.
- Add answer feedback.
- Save student session.
- Save every answer record.
- Build result page.

### Teacher Dashboard

- Build overview cards.
- Build student result table.
- Build question analytics.
- Build topic analytics.
- Add CSV export.
- Add simple teacher login or protected route.

### Quality

- Test on phone size.
- Test with 30+ fake student records.
- Check that data saves correctly.
- Check that exported CSV is readable.
- Make sure students cannot see teacher dashboard.

## Success Criteria

The project is successful when:

- Teacher can send one link to students.
- Students can play without help.
- Student answers are saved.
- Teacher can see who played and how they performed.
- The game feels more fun than a normal worksheet.
- Content follows Form 1 Sejarah KSSM topics.

## Important Notes For Future Agent

- Prioritize simple deployment and classroom usability.
- Do not require students to create accounts.
- Make teacher data easy to read.
- Keep KSSM topic tagging consistent.
- Use BM for student-facing quiz content unless the teacher requests another language.
- Use Chinese or bilingual labels for teacher-facing setup if helpful.
- Build MVP first before adding advanced game features.
