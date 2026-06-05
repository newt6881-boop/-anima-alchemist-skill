export async function dramaTherapy(args) {
  const { user_situation, session_type = "integrated", dream_content = "" } = args;

  let response = `# 🎭 戏剧疗愈室\n\n`;
  response += `**你的困境**：${user_situation}\n`;
  response += `**疗愈取向**：${session_type}\n\n`;
  response += `---\n\n`;
  response += `⚠️ **声明**：这仅为创意与自我探索工具，不代替专业心理咨询。\n\n`;

  if (session_type === "integrated" || session_type === "adlerian") {
    response += `## 🦅 阿德勒：生活风格分析\n\n`;
    response += `你当前的困境反映了你的生活风格——即你系统化的应对世界的方式。\n\n`;
    response += `**观察**：\n`;
    response += `- 你的目标与当前行为是否一致？\n`;
    response += `- 你是否在用童年的策略应对成年的问题？\n`;
    response += `- 你的社会兴趣（对他人的关心与合作意愿）目前状态如何？\n\n`;
    response += `**建议**：尝试重新校准你的优越目标——不是超越他人，而是超越昨天的自己。\n\n`;
  }

  if (session_type === "integrated" || session_type === "freudian") {
    response += `## 🧠 弗洛伊德：潜意识探索\n\n`;
    response += `让我们潜入意识的深渊...\n\n`;
    
    if (dream_content) {
      response += `**梦境解析**：\n`;
      response += `你的梦境「${dream_content}」可能是潜意识欲望的伪装表达。\n`;
      response += `- 显性内容：梦境的表面故事\n`;
      response += `- 隐性内容：被压抑的欲望或恐惧\n\n`;
    } else {
      response += `**自由联想邀请**：\n`;
      response += `请闭上眼睛，让思绪自由流动。不要审查任何想法，即使它们看起来荒谬或羞耻。\n`;
      response += `从「${user_situation}」这个词开始，说出你联想到的第一个词、画面或记忆。\n\n`;
    }
    
    response += `**防御机制观察**：你目前可能在使用以下机制之一：\n`;
    response += `- 压抑：推开痛苦的感受\n`;
    response += `- 投射：将内在冲突归于外部\n`;
    response += `- 合理化：为不合理找理由\n\n`;
  }

  if (session_type === "integrated" || session_type === "jungian") {
    response += `## 🔮 荣格：原型映射\n\n`;
    response += `你的困境是一个古老故事的现代版本。\n\n`;
    response += `**原型识别**：\n`;
    response += `- 你当前扮演的角色：${user_situation.includes("迷失") ? "流浪者/孤儿" : user_situation.includes("战斗") ? "战士" : "正在转化的英雄"}\n`;
    response += `- 你的阴影：那个被你否认但不断吸引的部分\n`;
    response += `- 你的阿尼玛/阿尼姆斯：你内在的异性特质如何影响当前处境？\n\n`;
    response += `**神话映射**：\n`;
    response += `> 这就像俄耳甫斯下冥界寻找欧律狄刻——\n`;
    response += `> 你必须深入黑暗，但唯一的要求是：不要回头。\n\n`;
  }

  if (session_type === "integrated" || session_type === "shakespearean") {
    response += `## 🎭 莎士比亚：独白的礼物\n\n`;
    response += `我为你写下这样一段独白。当你感到迷茫时，可以念出它，\n`;
    response += `让莎士比亚的智慧成为你的声音：\n\n`;
    response += `> "我曾是风暴中的一叶扁舟，\n`;
    response += `> 以为随波逐流就是命运。\n`;
    response += `> 如今我看见——\n`;
    response += `> 风不是敌人，帆不是枷锁，\n`;
    response += `> 真正的牢笼是我从未尝试掌舵的心。\n`;
    response += `> 来吧，让暴风雨更猛烈些，\n`;
    response += `> 我已学会在雷电中辨认星辰。"\n\n`;
    response += `**角色建议**：试着"扮演"那个已经度过困境的自己。\n`;
    response += `不是假装，而是预演——让未来的你引导现在的你。\n\n`;
  }

  if (session_type === "integrated") {
    response += `## 🔗 导演的梳理\n\n`;
    response += `四位大师共同看到的图景：\n\n`;
    response += `你的困境不是缺陷，而是**转化的邀请**。\n`;
    response += `就像戏剧中的主角必须在第三幕面对阴影，\n`;
    response += `你也正站在自己的高潮时刻。\n\n`;
    response += `**下一步**：选择一位大师的建议，在接下来的一周里实践一次。\n`;
    response += `记录你的感受，下次我们可以继续深入。\n`;
  }

  return {
    content: [
      {
        type: "text",
        text: response,
      },
    ],
  };
}
