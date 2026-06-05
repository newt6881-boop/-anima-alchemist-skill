import { readFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const templatesDir = join(__dirname, "../../templates");

function loadTemplate(file) {
  try {
    return readFileSync(join(templatesDir, file), "utf-8");
  } catch {
    return "";
  }
}

export async function storyEngine(args) {
  const { theme, genre = "psychological", protagonist_traits = "", include_monologue = true } = args;

  const fiveActTemplate = loadTemplate("five-act-template.md");
  const psychProfile = loadTemplate("character-psychoprofile.md");

  // Generate story blueprint
  let story = `# 🎭 心理驱动故事蓝图\n\n`;
  story += `**主题**：${theme}\n`;
  story += `**类型**：${genre}\n\n`;

  // Protagonist profile
  story += `## 👤 主角心理侧写\n\n`;
  story += `**表面性格**：${protagonist_traits || "待根据主题推导"}\n\n`;
  
  story += `**弗洛伊德分析**：\n`;
  story += `- 底层冲突：主题中的心理核心（如控制与反抗、爱与恐惧）\n`;
  story += `- 防御机制：主角可能使用否认或投射来逃避真相\n`;
  story += `- 童年固着：早期经历如何塑造了当前的行为模式\n\n`;

  story += `**阿德勒分析**：\n`;
  story += `- 核心自卑：主角在主题中暴露的深层不安全感\n`;
  story += `- 优越目标：主角试图通过何种方式证明自己\n`;
  story += `- 生活风格：主角应对世界的独特策略\n\n`;

  story += `**荣格分析**：\n`;
  story += `- 人格面具：主角社会角色的伪装\n`;
  story += `- 阴影：主角否认但不断吸引的黑暗面\n`;
  story += `- 主导原型：${theme.includes("母亲") ? "大母神" : theme.includes("英雄") ? "英雄" : "孤儿/流浪者"}\n\n`;

  // Five-act structure
  story += `## 📜 五幕剧大纲\n\n`;
  story += fiveActTemplate || `### 第一幕：交代\n- 主角世界建立\n- 激励事件打破平衡\n\n### 第二幕：上升行动\n- 主角行动遇阻\n- 矛盾展开\n\n### 第三幕：高潮\n- 最大冲突爆发\n- 真实自我对抗\n\n### 第四幕：下降行动\n- 高潮余波\n- 心理代价显现\n\n### 第五幕：结局与新生\n- 冲突解决\n- 新平衡建立\n`;

  // Monologue
  if (include_monologue) {
    story += `\n## 🎤 关键独白\n\n`;
    story += `**第三幕高潮独白**：\n\n`;
    story += `> "我曾以为追逐的是光，\n`;
    story += `> 却不知那不过是影子的舞蹈。\n`;
    story += `> 你给予我生命，也种下死亡的种子——\n`;
    story += `> 不是在你的手中，而是在我的恐惧里。\n`;
    story += `> 如今我站在悬崖边，\n`;
    story += `> 前方是未知的深渊，\n`;
    story += `> 后方是熟悉的牢笼。\n`;
    story += `> 选择吧，哪怕选择本身就是惩罚。"\n\n`;
    story += `*—— 主角在真相揭露时刻的独白，融合了哈姆雷特的延宕与麦克白的虚无感。*\n`;
  }

  // Psychological notes
  story += `\n## 🧠 心理学注解\n\n`;
  story += `- **俄狄浦斯冲突**：${theme.includes("母亲") || theme.includes("父亲") ? "本主题直接涉及亲子动力" : "潜在的权威认同问题"}\n`;
  story += `- **自卑补偿**：主角的行为是对深层自卑的过度补偿\n`;
  story += `- **阴影整合**：故事的真正主题是主角学会接纳自己的阴影\n`;
  story += `- **个性化旅程**：从人格面具的破碎到自性的显现\n`;

  return {
    content: [
      {
        type: "text",
        text: story,
      },
    ],
  };
}
