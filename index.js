require('dotenv').config();

const { Client, GatewayIntentBits, Events } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

const dickyQuotes = [
  "I'm eepy.",
  "No, I can't get on tonight.",
  "My coin clippings!!!!",
  "No, I'll be at Disney World.",
  "No, I can't get on Mondays.",
  "No, I can't get on Tuesdays.",
  "No, I can't get on Wednesdays.",
  "No, I can't get on Thursdays.",
  "No, I can't get on Fridays.",
  "No, I can't get on Saturdays.",
  "I want to go home where my stuff is.",
  "No, I can't get on Sundays.",
  "If I could have lunch with anyone dead or alive I would choose Post Malone.",
  "Post Malone.",
  "Thanos Truck.",
  "I don't count dirt.",
  "Yeah, I was at the lego store.",
  "I'll do three hundred for pokemon emerald.",
  "I'm playing my gameboy advance.",
  "My stummy hurt.",
  "Pee turned into a poop.",
  "It's 7pm I got to get off,",
  "It's my bed time.",
  "What he say fuck me for?",
  "I'm getting on minecraft.",
  "Dicky WILL NOT be buying you that.",
  "I hate women.",
  "Fuuuuuuck 2k.",
  "1 White Monster please!",
  "That place made me shit my pants.",
  "I can't eat there anymore.",
  "Astrobot was my game of the year.",
  "I'M A THREE TIME ELDEN LORD!",
];

client.once(Events.ClientReady, (c) => {
  console.log(`✅ Dicky Bot is online! Logged in as ${c.user.tag}`);
});

client.on(Events.MessageCreate, (message) => {
  // Ignore messages from bots
  if (message.author.bot) return;

  // Check if the bot was mentioned
  if (message.mentions.has(client.user)) {
    const quote = dickyQuotes[Math.floor(Math.random() * dickyQuotes.length)];
    message.reply(`*"${quote}"* — Dicky`);
  }
});

const token = process.env.DISCORD_TOKEN;
if (!token) {
  console.error('❌ Missing DISCORD_TOKEN environment variable. See README.md.');
  process.exit(1);
}

client.login(token);
