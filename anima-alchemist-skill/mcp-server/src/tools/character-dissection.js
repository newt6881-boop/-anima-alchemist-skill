import { readFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const refsDir = join(__dirname, "../../references");

function loadRef(category, file) {
  try {
    return readFileSync(join(refsDir, category, file), "utf-8");
  } catch {
    return "";
  }
}

export async function characterDissection(args) {
  const { character_name, character_description, source_work = "原创", focus = "full" } = args;

  // Load reference materials
  const shakespeareArchetypes = loadRef("shakespeare", "archetypes.md");
  const freudDefense = loadRef("freud", "defense-mechanisms.md");
  const adlerInferiority = loadRef("adler", "inferiority-complex.md");
  const jungArchetypes = loadRef("jung", "archetypes-catalog.md");

  let analysis = "";

  if (focus === "full" || focus === "freud") {
    analysis += `## 🧠 弗洛伊德视角\n\n`;
    analysis += `**潜意识分析**：\n`;
    analysis += `- 角色「${character_name}」的行为背后可能隐藏着被压抑的欲望或恐惧\n`;
    analysis += `- 从描述中识别防御机制：${character_description.includes("否认") || character_description.includes("投射") ? "已明确使用防御机制" : "需进一步探索其防御策略"}\n`;
    analysis += `- 童年创伤线索：${character_description.includes("童年") || character_description.includes("小时候") ? "描述中提及童年经历，可能是关键分析入口" : "建议追问童年经历以寻找固着点"}\n\n`;
    analysis += `**参考防御机制**：\n${freudDefense.split("\n").slice(0, 8).join("\n")}\n\n`;
  }

  if (focus === "full" || focus === "adler") {
    analysis += `## 🦅 阿德勒视角\n\n`;
    analysis += `**自卑与补偿分析**：\n`;
    analysis += `- 角色「${character_name}」的行为动机可能源于深层自卑感\n`;
    analysis += `- 优越目标：角色可能在追求什么来补偿自卑？\n`;
    analysis += `- 生活风格：角色形成了怎样的行为模式来应对世界？\n\n`;
    analysis += `**参考自卑理论**：\n${adlerInferiority.split("\n").slice(0, 8).join("\n")}\n\n`;
  }

  if (focus === "full" || focus === "jung") {
    analysis += `## 🔮 荣格视角\n\n`;
    analysis += `**原型分析**：\n`;
    analysis += `- 角色「${character_name}」可能对应的原型：\n`;
    analysis += `  - 人格面具：角色对外展示的形象\n`;
    analysis += `  - 阴影：角色压抑或否认的部分\n`;
    analysis += `  - 可能的主导原型：${character_description.includes("英雄") ? "英雄" : character_description.includes("智者") ? "智者" : "待进一步识别"}\n\n`;
    analysis += `**参考原型目录**：\n${jungArchetypes.split("\n").slice(0, 12).join("\n")}\n\n`;
  }

  if (focus === "full" || focus === "shakespeare") {
    analysis += `## 🎭 莎士比亚视角\n\n`;
    analysis += `**戏剧转化**：\n`;
    analysis += `- 角色「${character_name}」的标志性台词建议：\n`;
    analysis += `  > "我的内心住着两个灵魂，一个渴望光明，一个沉溺黑暗..."\n\n`;
    analysis += `- 情节功能：${source_work !== "原创" ? "作为经典角色的重新诠释" : "可作为悲剧英雄或复杂反派的塑造"}\n`;
    analysis += `- 推荐弧线：从${character_description.includes("权力") ? "野心膨胀到自我毁灭" : "自我欺骗到觉醒认知"}\n\n`;
    analysis += `**参考原型**：\n${shakespeareArchetypes.split("\n").slice(0, 10).join("\n")}\n\n`;
  }

  if (focus === "full") {
    analysis += `## 🔗 交叉启示\n\n`;
    analysis += `四位大师的共识：角色「${character_name}」的核心冲突在于**外在成就与内在空虚的对立**。\n\n`;
    analysis += `- 弗洛伊德揭示其恐惧的根源\n`;
    analysis += `- 阿德勒解释其过度补偿的驱动力\n`;
    analysis += `- 荣格指出其尚未整合的阴影\n`;
    analysis += `- 莎士比亚提供将其转化为戏剧的具体路径\n`;
  }

  return {
    content: [
      {
        type: "text",
        text: `# 🎭🧠🦅🔮 角色精神解剖报告：${character_name}\n\n**来源**：${source_work}\n**分析焦点**：${focus === "full" ? "四人联合会诊" : focus + "主导分析"}\n\n${analysis}\n\n---\n*分析基于灵魂炼金院知识库 v2.0*`,
      },
    ],
  };
}
