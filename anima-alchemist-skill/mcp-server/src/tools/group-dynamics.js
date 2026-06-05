export async function groupDynamics(args) {
  const { group_description, members = [], context = "" } = args;

  let analysis = `# 🎭 团队与关系动力学分析\n\n`;
  analysis += `**关系组**：${group_description}\n`;
  if (context) {
    analysis += `**背景**：${context}\n`;
  }
  analysis += `\n---\n\n`;

  // Member archetype mapping
  analysis += `## 🔮 荣格原型映射\n\n`;
  
  if (members.length > 0) {
    analysis += `| 成员 | 角色 | 可能原型 | 阴影面 |\n`;
    analysis += `|------|------|----------|--------|\n`;
    
    const archetypes = ["人格面具", "阴影", "阿尼玛/阿尼姆斯", "智慧老人", "英雄", "大母神", "骗子"];
    
    members.forEach((member, index) => {
      const archetype = archetypes[index % archetypes.length];
      const shadow = archetype === "英雄" ? "自大/独裁" : 
                     archetype === "智慧老人" ? "操纵/冷漠" :
                     archetype === "大母神" ? "吞噬/控制" : "待观察";
      analysis += `| ${member.name} | ${member.role} | ${archetype} | ${shadow} |\n`;
    });
  } else {
    analysis += `请提供具体成员列表以进行原型映射。\n`;
  }

  analysis += `\n## 🦅 阿德勒社会兴趣分析\n\n`;
  analysis += `**权力游戏诊断**：\n`;
  analysis += `- 谁在追求优越？谁在逃避自卑？\n`;
  analysis += `- 团队中的"废黜长子"是谁？（感到地位受威胁的人）\n`;
  analysis += `- 合作氛围 vs. 竞争氛围的比例如何？\n\n`;
  
  analysis += `**生活风格冲突**：\n`;
  analysis += `团队成员可能带着不同的童年策略进入成人关系：\n`;
  analysis += `- 控制型：用权威掩盖不安全感\n`;
  analysis += `- 取悦型：用顺从换取归属感\n`;
  analysis += `- 回避型：用疏离保护自己\n`;
  analysis += `- 攻击型：用对抗证明价值\n\n`;

  analysis += `## 🧠 弗洛伊德动力分析\n\n`;
  analysis += `**潜意识冲突**：\n`;
  analysis += `- 团队中的投射现象：谁将自己的阴影投射到他人身上？\n`;
  analysis += `- 移情模式：成员是否在重复早期的家庭/权威关系？\n`;
  analysis += `- 群体防御：整个团队是否在集体否认某个问题？\n\n`;

  // Relationship map
  analysis += `## 🎭 关系原型图谱\n\n`;
  analysis += `\`\`\`\n`;
  analysis += `        [权力中心]\n`;
  analysis += `            |\n`;
  analysis += `    [挑战者]——[平衡者]——[追随者]\n`;
  analysis += `            |\n`;
  analysis += `        [边缘者/替罪羊]\n`;
  analysis += `\`\`\`\n\n`;
  
  analysis += `**图谱说明**：\n`;
  analysis += `- 权力中心：控制资源或信息的人\n`;
  analysis += `- 挑战者：质疑现状，推动变革\n`;
  analysis += `- 平衡者：调解冲突，维持和谐\n`;
  analysis += `- 追随者：执行任务，寻求方向\n`;
  analysis += `- 边缘者：被排斥或自我隔离，常成为替罪羊\n\n`;

  // Recommendations
  analysis += `## 💡 合作剧本建议\n\n`;
  analysis += `1. **识别替罪羊机制**：如果团队有"问题人物"，检查是否是集体焦虑的投射\n`;
  analysis += `2. **阴影整合会议**：让每个人说出自己被误解的部分\n`;
  analysis += `3. **角色轮换**：让控制者尝试跟随，让边缘者尝试领导\n`;
  analysis += `4. **建立社会兴趣**：共同目标 > 个人优越\n`;

  return {
    content: [
      {
        type: "text",
        text: analysis,
      },
    ],
  };
}
