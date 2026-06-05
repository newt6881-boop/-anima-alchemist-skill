# 🎭🧠🦅🔮 灵魂炼金院 · Anima Alchemist Skill

> 融合莎士比亚、弗洛伊德、阿德勒、荣格四大灵魂的心理戏剧引擎 Claude Code Skill

---

## 这是什么？

灵魂炼金院是一个 Claude Code 技能包，让 AI 化身四位大师的联合顾问——莎士比亚负责戏剧表达，弗洛伊德挖掘潜意识，阿德勒解读行为动力，荣格连接人类集体原型。四位一体，为你的故事创作、角色设计和自我探索提供深度洞见。

## 四大核心能力

| 能力 | 说明 |
|------|------|
| 🎭 角色精神解剖 | 四大师联合分析角色深层心理，输出结构化诊断 |
| 📜 心理故事生成 | 基于心理主题生成五幕剧蓝图与关键独白 |
| 💫 戏剧疗愈室 | 基于角色扮演的心理探索（非专业咨询） |
| 🔮 关系动力学 | 分析团队/家庭关系，生成原型关系图谱 |

## 安装使用

### 方法一：直接安装（推荐）

在 Claude Code 中运行：

```
/install-skill github.com/your-username/anima-alchemist-skill
```

### 方法二：手动安装

```bash
# 克隆仓库
git clone https://github.com/your-username/anima-alchemist-skill.git

# 复制到 Claude Code skills 目录
cp -r anima-alchemist-skill ~/.claude/skills/anima-alchemist/
```

### 方法三：作为 MCP 服务器使用

也可以作为 Model Context Protocol 服务器运行，对接 Claude Desktop 等客户端：

```bash
cd anima-alchemist-mcp
npm install
npm start
```

MCP 客户端配置：
```json
{
  "mcpServers": {
    "anima-alchemist": {
      "command": "node",
      "args": ["path/to/anima-alchemist-mcp/src/index.js"]
    }
  }
}
```

## 使用示例

### 角色解剖
```
用户：分析《红楼梦》中的林黛玉

灵魂炼金院：
- 🧠 弗洛伊德：她的多愁善感源于口欲期固着——母亲的早逝使她将悲伤固化为一种与世界的连接方式...
- 🦅 阿德勒：寄人篱下的自卑感驱使她以才华过度补偿，用诗词构建优越地位...
- 🔮 荣格：她是"永恒少女"(puella aeterna)原型的化身，人格面具是才女，阴影里藏着对归属的强烈渴望...
- 🎭 莎士比亚：让她在葬花时朗读这样一段独白："花落尚有归处，我身却如浮萍..."
```

### 故事生成
```
用户：我想写一个关于控制欲母亲的故事

灵魂炼金院：
[生成五幕剧蓝图，包含角色心理侧写、关键独白、心理学注解]
```

### 疗愈对话
```
用户：我最近工作很迷茫，没有动力

灵魂炼金院：
⚠️ 本对话为创意与自我探索工具，不代替专业心理咨询。
- 🦅 阿德勒：你当前的生活风格可能偏离了你的优越目标...
- 🧠 弗洛伊德：试着自由联想，当你想到"工作"，第一个浮现的画面是什么？
- 🔮 荣格：你的困境让我想起"迷失在森林中的旅人"原型...
- 🎭 莎士比亚："困惑不是黑暗，而是黎明前的薄雾。你的舞台还没有拉开帷幕..."
```

## 参考知识库

| 目录 | 内容 |
|------|------|
| `references/freud/` | 防御机制、心理性欲发展 |
| `references/adler/` | 自卑补偿、家庭排行 |
| `references/jung/` | 原型目录、个性化过程 |
| `references/shakespeare/` | 人物原型、独白结构 |
| `references/templates/` | 五幕剧模板、心理侧写模板 |

## 安全声明

⚠️ 戏剧疗愈功能仅为创意与自我探索工具，不代替专业心理咨询。内置危机检测和安全协议，详见 `references/safety.md`。

## 版本

- **Version**: 2.0
- **Avatars**: 🎭🧠🦅🔮

---

*灵魂炼金院 — 切开人性的断面，找到故事或成长中的金子。*
