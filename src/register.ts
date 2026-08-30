import { REST, Routes } from "discord.js";
import gen from "./gen.js";

export async function registerCommands() {
  const token = process.env.BOT_TOKEN;
  const clientId = process.env.CLIENT_ID;

  if (!token || !clientId) {
    console.error("Missing BOT_TOKEN or CLIENT_ID in .env");
    process.exit(1);
  }

  const commands = [gen.data.toJSON()];
  const rest = new REST({ version: "10" }).setToken(token);

  console.log(`Registering ${commands.length} command(s)...`);

  await rest.put(Routes.applicationCommands(clientId), {
    body: commands,
  });

  console.log("Global commands registered");
}

// run directly when called as script, not when imported
if (import.meta.main) {
  registerCommands();
}
