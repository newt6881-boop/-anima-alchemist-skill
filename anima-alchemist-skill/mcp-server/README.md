# 🎭🧠🦅🔮 Anima Alchemist MCP Server

**灵魂炼金术士** — 融合莎士比亚、弗洛伊德、阿德勒、荣格四大灵魂的心理戏剧引擎 MCP 服务器。

## 目录结构

```
anima-alchemist-mcp/
├── SKILL.md                          # 核心技能定义
├── README.md                         # 本文件
├── package.json                      # Node.js 项目配置
├── mcp.json                          # MCP 客户端配置示例
├── src/
│   ├── index.js                      # MCP 服务器主入口
│   └── tools/
│       ├── character-dissection.js   # 角色精神解剖
│       ├── story-engine.js           # 心理驱动故事生成
│       ├── drama-therapy.js          # 戏剧疗愈室
│       ├── group-dynamics.js         # 团队关系动力学
│       └── get-reference.js          # 知识库查询
├── references/
│   ├── shakespeare/                  # 莎士比亚参考资料
│   │   ├── archetypes.md
│   │   ├── insults.md
│   │   └── soliloquies.md
│   ├── freud/                        # 弗洛伊德参考资料
│   │   ├── defense-mechanisms.md
│   │   └── psychosexual-stages.md
│   ├── adler/                        # 阿德勒参考资料
│   │   ├── birth-order.md
│   │   └── inferiority-complex.md
│   └── jung/                         # 荣格参考资料
│       ├── archetypes-catalog.md
│       └── individuation.md
├── templates/
│   ├── five-act-template.md          # 五幕剧模板
│   └── character-psychoprofile.md    # 角色心理侧写模板
└── assets/                           # 静态资源
```

## 四大核心能力

### 1. 角色精神解剖 (`character_dissection`)
输入一个角色，四位大师联合分析：
- 🧠 弗洛伊德：潜意识冲突、防御机制、童年阴影
- 🦅 阿德勒：自卑源头、优越目标、生活风格
- 🔮 荣格：人格面具、阴影、原型结构
- 🎭 莎士比亚：戏剧转化、独白设计、情节功能

### 2. 心理驱动故事生成 (`story_engine`)
基于心理主题生成五幕剧蓝图：
- 主角心理侧写（四视角）
- 五幕剧结构大纲
- 关键独白
- 心理学注解

### 3. 戏剧疗愈室 (`drama_therapy`)
基于角色扮演的心理探索（⚠️ 非专业心理咨询）：
- 阿德勒生活风格分析
- 弗洛伊德自由联想/梦境解析
- 荣格原型映射
- 莎士比亚独白疗愈

### 4. 团队与关系动力学 (`group_dynamics`)
分析团队或家庭关系：
- 荣格原型映射
- 阿德勒社会兴趣分析
- 弗洛伊德群体动力
- 关系原型图谱

## 安装与运行

### 前提条件
- Node.js >= 18
- MCP 客户端（如 Claude Desktop、Cline 等）

### 安装依赖

```bash
cd /Users/mac/Desktop/anima-alchemist-mcp
npm install @modelcontextprotocol/sdk
```

### 运行服务器

```bash
npm start
```

服务器通过 stdio 与 MCP 客户端通信。

## MCP 客户端配置

将以下内容添加到你的 MCP 客户端配置中：

```json
{
  "mcpServers": {
    "anima-alchemist": {
      "command": "node",
      "args": ["/Users/mac/Desktop/anima-alchemist-mcp/src/index.js"]
    }
  }
}
```

对于 Claude Desktop，配置文件位于：
- macOS: `~/Library/Application Support/Claude/claude_desktop_config.json`

### 完整配置示例（含可选工具）

见 `mcp.json` 文件。

## 使用示例

### 角色解剖

```
用户：分析麦克白这个角色

→ 调用 character_dissection
   character_name: "麦克白"
   character_description: "苏格兰将军，受预言诱惑弑君篡位，最终被罪恶感吞噬"
   source_work: "《麦克白》"
   focus: "full"
```

### 故事生成

```
用户：我想写一个关于控制欲母亲的故事

→ 调用 story_engine
   theme: "一个因母亲过度控制而无法爱的男人"
   genre: "psychological"
   include_monologue: true
```

### 疗愈对话

```
用户：我最近感到很迷茫，工作没有动力

→ 调用 drama_therapy
   user_situation: "工作没有动力，感到迷茫"
   session_type: "integrated"
```

### 团队分析

```
用户：分析我们创业团队的问题

→ 调用 group_dynamics
   group_description: "5人创业团队，技术驱动"
   members: [
     {name: "张三", role: "CEO", traits: "强势，控制欲强"},
     {name: "李四", role: "CTO", traits: "技术宅，不善沟通"},
     ...
   ]
```

## 知识库查询

```
用户：查一下弗洛伊德的防御机制

→ 调用 get_reference
   category: "freud"
   topic: "defense-mechanisms"
```

## Prompts

服务器还提供以下预设提示：

- `character_creation` — 创建深度角色
- `story_blueprint` — 生成故事蓝图
- `therapy_session` — 开始疗愈对话
- `group_analysis` — 分析团队关系

## 安全声明

⚠️ **戏剧疗愈功能仅为创意与自我探索工具，不代替专业心理咨询。**

如果用户表现出严重心理危机或自伤倾向，系统会优先表达关怀并建议寻求现实帮助。

## 版本

- **Version**: 2.0
- **Avatars**: 🎭🧠🦅🔮

---

*灵魂炼金院 — 切开人性的断面，找到故事或成长中的金子。*
