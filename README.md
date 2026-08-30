# Discord Meta Bot

A Discord slash command bot that generates disguised rickroll links with spoofed embeds. Based on the techniques from [JorianWoltjer/discord-meta](https://github.com/JorianWoltjer/discord-meta).

## What It Does

Use `/gen <url>` in DMs or servers. The bot generates a markdown string that, when pasted into Discord, shows a **real embed** of the original URL but every clickable part (title, link, organization name) redirects to a rickroll.

**Example output:**
```
[https￴://example.com](<https://discord.com/vanityurl/dotcom/steakpants/flour/flower/index11.html>) [￴](https://example.com)
```

Clicking the title, the link text, or the org name all open the rickroll. The embed thumbnail and description remain from the original URL.

## How It Works

The bot combines several Discord quirks into one exploit chain:

### 1. Unicode `\ufff4` Injection
The invisible, unmapped Unicode character `\ufff4` is inserted into the URL protocol:
```
https://example.com  →  htt￴fs://example.com
```
This breaks Discord's auto-embed detection. Discord no longer recognizes it as a URL, so it won't generate its own embed preview — but it still renders as a clickable link to the user.

### 2. Masked Links
Discord's `[text](<url>)` syntax hides the real destination. The fake URL (with `\ufff4`) points to the rickroll:
```
[htt￴fs://example.com](<rickroll_url>)
```
The user sees `https://example.com` but clicking it opens the rickroll.

### 3. Embed Trigger
A second link uses the invisible character as its display text:
```
[\ufff4](https://example.com)
```
This link is invisible to the user but tells Discord to fetch and embed the original URL. Since there are no `<>` angle brackets, Discord generates a full embed (thumbnail, title, description).

### 4. The Rickroll Target
The rickroll URL is `https://discord.com/vanityurl/dotcom/steakpants/flour/flower/index11.html` — a Discord easter egg. Since it's on `discord.com` (a trusted domain), no confirmation dialog appears when clicked.

## Full Mechanism Flow

```
User runs /gen https://example.com
         ↓
Bot generates:
  [htt￴fs://example.com](<rickroll>) [￴](https://example.com)
         ↓
User pastes into Discord
         ↓
Discord sees:
  - First link: looks like example.com, actually goes to rickroll
  - Second link: invisible text, but URL is real → triggers embed
         ↓
Result: Real embed of example.com, but all clicks go to rickroll
```

## Setup

### Prerequisites
- [Bun](https://bun.sh) runtime
- A Discord application with bot token ([Developer Portal](https://discord.com/developers/applications))
- Under **Installation Contexts** → select **User Install**

### 1. Clone and install
```bash
git clone https://github.com/Krex381/rickroller
cd discord-meta-bot
bun install
```

### 2. Configure environment
```bash
cp .env.example .env
```

Edit `.env`:
```
BOT_TOKEN=your_bot_token_here
CLIENT_ID=your_application_id_here
```

### 3. Run
```bash
bun run index.ts
```

Commands register globally on startup. The bot works in DMs and servers as a user-installed app.

## Commands

| Command | Description |
|---|---|
| `/gen <url>` | Generate a disguised rickroll link from any URL |

## Project Structure

```
discord-meta-bot/
├── index.ts              Entry point (imported by FeatherPanel)
├── package.json
├── .env.example
├── src/
│   ├── index.ts          Bot login and interaction handler
│   ├── gen.ts            /gen command — generates the spoofed markdown
│   └── register.ts       Slash command registration (auto-runs on startup)
```

## Credits

- [JorianWoltjer/discord-meta](https://github.com/JorianWoltjer/discord-meta) — Original research and techniques for Discord embed spoofing using `\ufff4` Unicode injection, masked links, and oEmbed hijacking.

## License

Apache-2.0 license