import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "辅食添加指南";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "solid_food",
    description: "辅食添加指南：按参数返回明确建议（医学内容请遵医嘱）。",
    parameters: {"months":{"type":"number","required":true,"description":"宝宝月龄（6-24）"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const months = Number(a.months);
  let stage, foods;
  if (months < 6) { stage = "尚未到添加辅食时间"; foods = "纯母乳/配方奶即可，6月龄前不加辅食"; }
  else if (months <= 6) { stage = "初期(6月龄)"; foods = "高铁米粉、单一泥糊（南瓜/土豆/苹果），从1勺开始，每日1-2次"; }
  else if (months <= 8) { stage = "中期(7-8月龄)"; foods = "稠粥/烂面、菜末肉末、蛋黄，每日2次，可添加手指食物"; }
  else if (months <= 11) { stage = "后期(9-11月龄)"; foods = "碎状食物、小块软食、全蛋，每日3次+奶，学习自主进食"; }
  else { stage = "幼儿期(12月龄+)"; foods = "接近家庭饮食（少盐少油），每日3餐2点，奶量400-600ml"; }
  return { output: { months, stage, advice: foods, note: "辅食添加原则：由少到多、由稀到稠、由细到粗、一次一种观察过敏；1岁前不加盐、3岁前少糖。铁强化米粉为第一口首选。" } };
})(args),
  }));
}

export { apply, inject, name };
