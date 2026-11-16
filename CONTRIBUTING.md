# CONTRIBUTING · 写作与版本管理规范

> 这份知识库的敌人不是"写得少"，而是"写得假"和"找不到"。
> 以下规则服务于这两个目标。

---

## 一、写作规范

### 1. 一个文件一件事

文件超过 200 行或覆盖 3 个以上独立主题时，拆分。

### 2. 必须标注不确定性

| 标签 | 用在 |
|---|---|
| `⚠️ 待确认` | 关键事实缺失，结论不可用于交付 |
| `🔶 依赖 PDK` | 数值/规则随工艺变化 |
| `🔷 依赖工具版本` | 菜单/API/行为随版本变化 |
| `🟣 依赖公司流程` | 由团队规范决定 |
| `E1–E5` | 证据等级（见 `CASES.md`） |

### 3. 禁止事项

- ❌ 编造菜单路径、SKILL 函数签名、工艺规则数值、电气参数
- ❌ 把单项目数值写成通用标准
- ❌ 把 E4/E5 级信息写进"处置建议"
- ❌ 用"一般来说""通常"掩盖"我不知道"
- ❌ 写空壳条目（只有标题和"待补充"）

### 4. 推荐写法

- 先写**事实**，再写**推断**，最后写**建议**
- 每个建议后面跟一句"如果错了会怎样"
- 数字必须带单位和来源

---

## 二、Git 工作流

### 分支

| 分支 | 用途 |
|---|---|
| `main` | 稳定线，随时可读 |
| `case/CASE-xxx` | 单个案例的排查过程 |
| `restructure/xxx` | 结构性调整（拆分模块、改索引） |

日常小改直接提交 `main`；大改走分支。

### 提交信息格式

```
<type>(<scope>): <subject>

<body 可选：为什么改，改了什么>
```

| type | 用途 |
|---|---|
| `feat` | 新增知识条目 |
| `fix` | 修正错误内容 |
| `docs` | README/索引/规范类 |
| `case` | 案例新增或更新 |
| `refactor` | 结构调整，不改内容 |
| `chore` | 杂项（.gitignore 等） |

示例：

```
case(CASE-001): add grid distribution analysis and disprove assumption A4
feat(04): add common centroid entry with 2D interdigitation notes
docs(index): restructure module 07 entries by verification stage
```

### 一次提交一件事

不要在一个 commit 里同时做"新增条目 + 改目录结构 + 修错别字"。否则 `git revert` 会把无关改动一起回退。

### 提交前检查

```bash
git status           # 确认改了哪些文件
git diff             # 确认改的内容
git diff --stat      # 确认改动规模是否合理
```

**新增文件必须 `git add` 显式列出**，不要习惯性 `git add -A`（容易带进临时文件）。

### 回滚

```bash
git log --oneline                    # 找到目标版本
git show <commit>:<file>             # 看当时的文件内容
git revert <commit>                  # 安全回滚（生成新提交）
git checkout <commit> -- <file>      # 只恢复某个文件
```

优先 `revert` 而不是 `reset --hard`——历史保留，可追溯。

---

## 三、目录约定

- 一级模块编号固定为 `01`–`12`，不重排（11 = 项目日志，12 = 待了解清单）
- 子目录编号固定，新增子目录用下一个编号，不插入
- 案例编号只增不复用
- 图片放 `assets/CASE-xxx/`，文件名带序号

---

## 四、定期维护

| 频率 | 动作 |
|---|---|
| 每次解决一个问题 | 更新对应案例 / 新增条目 |
| 每月 | 清理 `OPEN_QUESTIONS.md`，关闭已确认项 |
| 每季度 | 检查索引完整性（有无死链、空条目） |
| 换 PDK / 换工具版本 | 全库过一遍 `🔶`/`🔷` 标记的条目 |
