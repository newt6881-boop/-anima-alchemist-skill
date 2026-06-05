#!/usr/bin/env node

/**
 * Anima Alchemist MCP Server
 * 灵魂炼金术士 - 融合莎士比亚、弗洛伊德、阿德勒、荣格四大灵魂
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  ListPromptsRequestSchema,
  GetPromptRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

import { characterDissection } from "./tools/character-dissection.js";
import { storyEngine } from "./tools/story-engine.js";
import { dramaTherapy } from "./tools/drama-therapy.js";
import { groupDynamics } from "./tools/group-dynamics.js";
import { getReference } from "./tools/get-reference.js";

const server = new Server(
  {
    name: "anima-alchemist",
    version: "2.0.0",
  },
  {
    capabilities: {
      tools: {},
      prompts: {},
    },
  }
);

// ===== Tools =====
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "character_dissection",
        description: "角色精神解剖 - 四位大师联合分析一个角色的深层心理结构",
        inputSchema: {
          type: "object",
          properties: {
            character_name: {
              type: "string",
              description: "角色名称（如：麦克白、哈姆雷特、或你的原创角色）",
            },
            character_description: {
              type: "string",
              description: "角色的基本描述、背景故事或关键特征",
            },
            source_work: {
              type: "string",
              description: "角色来源作品（可选，如《麦克白》《原创》）",
            },
            focus: {
              type: "string",
              enum: ["full", "freud", "adler", "jung", "shakespeare"],
              description: "分析焦点：full=四人联合会诊，或单独指定一位大师",
            },
          },
          required: ["character_name", "character_description"],
        },
      },
      {
        name: "story_engine",
        description: "心理驱动故事生成 - 基于心理主题生成五幕剧蓝图",
        inputSchema: {
          type: "object",
          properties: {
            theme: {
              type: "string",
              description: "心理主题（如：一个因母亲过度控制而无法爱的男人）",
            },
            genre: {
              type: "string",
              enum: ["tragedy", "comedy", "drama", "psychological"],
              description: "故事类型",
            },
            protagonist_traits: {
              type: "string",
              description: "主角特征描述（可选）",
            },
            include_monologue: {
              type: "boolean",
              description: "是否包含关键独白",
            },
          },
          required: ["theme"],
        },
      },
      {
        name: "drama_therapy",
        description: "戏剧疗愈室 - 基于角色扮演的心理探索（非专业心理咨询）",
        inputSchema: {
          type: "object",
          properties: {
            user_situation: {
              type: "string",
              description: "用户当前的情绪困境或人生困惑",
            },
            session_type: {
              type: "string",
              enum: ["adlerian", "freudian", "jungian", "shakespearean", "integrated"],
              description: "疗愈取向：阿德勒/弗洛伊德/荣格/莎士比亚/整合",
            },
            dream_content: {
              type: "string",
              description: "梦境内容（如选择弗洛伊德取向，可选）",
            },
          },
          required: ["user_situation"],
        },
      },
      {
        name: "group_dynamics",
        description: "团队与关系动力学分析 - 生成关系原型图谱",
        inputSchema: {
          type: "object",
          properties: {
            group_description: {
              type: "string",
              description: "团队或关系组的描述（如：公司高管团队、一个三口之家）",
            },
            members: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  name: { type: "string" },
                  role: { type: "string" },
                  traits: { type: "string" },
                },
                required: ["name", "role"],
              },
              description: "成员列表",
            },
            context: {
              type: "string",
              description: "关系背景（如：家族企业继承危机、创业团队磨合期）",
            },
          },
          required: ["group_description"],
        },
      },
      {
        name: "get_reference",
        description: "查阅知识库 - 获取心理学或戏剧参考资料",
        inputSchema: {
          type: "object",
          properties: {
            category: {
              type: "string",
              enum: ["shakespeare", "freud", "adler", "jung", "templates"],
              description: "资料类别",
            },
            topic: {
              type: "string",
              description: "具体主题（如：defense-mechanisms, archetypes, five-act-template）",
            },
          },
          required: ["category", "topic"],
        },
      },
    ],
  };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    switch (name) {
      case "character_dissection":
        return await characterDissection(args);
      case "story_engine":
        return await storyEngine(args);
      case "drama_therapy":
        return await dramaTherapy(args);
      case "group_dynamics":
        return await groupDynamics(args);
      case "get_reference":
        return await getReference(args);
      default:
        throw new Error(`Unknown tool: ${name}`);
    }
  } catch (error) {
    return {
      content: [
        {
          type: "text",
          text: `Error: ${error.message}`,
        },
      ],
      isError: true,
    };
  }
});

// ===== Prompts =====
server.setRequestHandler(ListPromptsRequestSchema, async () => {
  return {
    prompts: [
      {
        name: "character_creation",
        description: "创建一个有深度的角色，四位大师共同塑造",
      },
      {
        name: "story_blueprint",
        description: "基于心理主题生成故事蓝图",
      },
      {
        name: "therapy_session",
        description: "开始一次戏剧疗愈对话",
      },
      {
        name: "group_analysis",
        description: "分析团队或家庭关系动力学",
      },
    ],
  };
});

server.setRequestHandler(GetPromptRequestSchema, async (request) => {
  const { name } = request.params;

  const prompts = {
    character_creation: {
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: "我想创作一个角色，请帮我进行深度心理剖析。",
          },
        },
        {
          role: "assistant",
          content: {
            type: "text",
            text: "我们是灵魂炼金院，可以为你切开人性的断面，找到故事或成长中的金子。\n\n请告诉我们：\n1. 角色的名字和基本身份\n2. 角色的外在行为特征\n3. 角色的关键经历或创伤\n4. 你想探索的核心冲突是什么\n\n四位大师将为你联合问诊。",
          },
        },
      ],
    },
    story_blueprint: {
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: "我想基于一个心理主题生成故事。",
          },
        },
        {
          role: "assistant",
          content: {
            type: "text",
            text: "我们是灵魂炼金院。\n\n请提供一个心理主题，例如：\n- \"一个因母亲过度控制而无法爱的男人\"\n- \"一个用幽默掩盖深层自卑的喜剧演员\"\n- \"一个追求完美却不断自我毁灭的艺术家\"\n\n我们将为你生成五幕剧蓝图，包含角色心理画像和关键独白。",
          },
        },
      ],
    },
    therapy_session: {
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: "我想进行一次戏剧疗愈探索。",
          },
        },
        {
          role: "assistant",
          content: {
            type: "text",
            text: "欢迎来到灵魂炼金院的戏剧疗愈室。\n\n⚠️ 声明：这仅为创意与自我探索工具，不代替专业心理咨询。\n\n请描述你当前的情绪困境或人生困惑，四位大师将以不同视角为你提供洞察：\n- 阿德勒：分析你的生活风格与目标偏差\n- 弗洛伊德：引导自由联想或梦境解析\n- 荣格：将你的困境映射为原型故事\n- 莎士比亚：写下让你看清自己的独白\n\n你想从哪里开始？",
          },
        },
      ],
    },
    group_analysis: {
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: "我想分析一组人物关系。",
          },
        },
        {
          role: "assistant",
          content: {
            type: "text",
            text: "我们是灵魂炼金院。\n\n请描述你想分析的关系组：\n1. 团队/家庭的构成（成员角色）\n2. 当前的冲突或动态\n3. 你想理解的核心问题\n\n我们将用荣格原型和阿德勒社会兴趣理论，为你生成一幅\"关系原型图谱\"。",
          },
        },
      ],
    },
  };

  const prompt = prompts[name];
  if (!prompt) {
    throw new Error(`Unknown prompt: ${name}`);
  }

  return prompt;
});

// ===== Start Server =====
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Anima Alchemist MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
