import {
  SlashCommandBuilder,
  MessageFlags,
  type ChatInputCommandInteraction,
} from "discord.js";

const RICKROLL =
  "https://discord.com/vanityurl/dotcom/steakpants/flour/flower/index11.html";

export default {
  data: new SlashCommandBuilder()
    .setName("gen")
    .setDescription("Generate a disguised rickroll link from a URL")
    .setContexts(0, 1, 2) // GUILD, BOT_DM, PRIVATE_CHANNEL
    .setIntegrationTypes(1) // USER_INSTALL
    .addStringOption((option) =>
      option
        .setName("url")
        .setDescription("The target URL to disguise")
        .setRequired(true)
    ),

  async execute(interaction: ChatInputCommandInteraction) {
    const url = interaction.options.getString("url", true);

    if (!url.startsWith("http://") && !url.startsWith("https://")) {
      await interaction.reply({
        content: "Invalid URL. Must start with `http://` or `https://`",
        flags: MessageFlags.Ephemeral,
      });
      return;
    }

    const invisible = "\ufff4";
    const protocolEnd = url.indexOf("://");
    const fakeUrl =
      url.slice(0, protocolEnd) + invisible + url.slice(protocolEnd);

    // first link: fake URL -> rickroll (with <> to hide embed)
    // second link: invisible char -> original URL (NO <> to trigger embed)
    const output = `[${fakeUrl}](<${RICKROLL}>) [\ufff4](${url})`;

    await interaction.reply({
      content: `PC:\n\`\`\`\n${output}\n\`\`\`\nPHONE:\n\`\`${output}\`\``,
      flags: MessageFlags.Ephemeral,
    });
  },
};
