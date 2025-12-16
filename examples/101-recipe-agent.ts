import { Agent, run, tool } from "@openai/agents";
import { z } from "zod";

/**
 * Tool: get_recipe_ingredients
 */
const get_recipe_ingredients = tool({
  name: "get_recipe_ingredients",
  description: "Returns the ingredients needed for a specific dish.",
  parameters: z.object({
    dishName: z.string(),
  }),
  execute: async ({ dishName }) => {
    if (dishName.trim().toLowerCase() === "spaghetti carbonara") {
      return `
Ingredients for Spaghetti Carbonara:
- Spaghetti
- Eggs
- Pecorino Romano cheese
- Guanciale
- Black pepper
      `;
    }

    return "Sorry, I don't know the recipe for that dish.";
  },
});

/**
 * Agent definition
 */
const recipeAgent = new Agent({
  name: "Recipe Agent",
  instructions: "You are a helpful chef that can provide recipes.",
  tools: [get_recipe_ingredients],
});

/**
 * Run the agent
 */
async function main() {
  const result = await run(
    recipeAgent,
    "What do I need to make Spaghetti Carbonara?"
  );

  console.log(result.finalOutput);
}

main();
