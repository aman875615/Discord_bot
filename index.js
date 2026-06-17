// const {Client, GatewayIntentBits} = require('discord.js');

// const client = new Client({
//     intents: [
//         GatewayIntentBits.Guilds,
//         GatewayIntentBits.GuildMessages,
//         GatewayIntentBits.MessageContent,
//     ],    
// })
// client.on("messageCreate", (message) => {
//   if(message.author.bot) return;

//   if(message.content.startsWith("create")) {
//     const url = message.content.split("create")[1];
//     return message.reply({
//       content: "Genereting Short Id for " + url,
//     });
//   }

//   message.reply({
//     content: `Hello, kaise ho  ${message.author.username}! You said: "${message.content}"`,
//   });
// });

// client.on("interactionCreate", (interaction) => {
//   if(!interaction.isCommand()) return;
//   if(interaction.commandName === "ping") {
//     interaction.reply("Pong!");
//   }
// });

require("dotenv").config(
  {path: "./.env"}
);
const { Client, GatewayIntentBits } = require("discord.js");
const OpenAI = require("openai");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;

  try {
    // user ka message OpenAI ko bhejna
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini", // fast & cheap
      messages: [
        {
          role: "system",
          content: "You are a friendly Hindi-English Discord bot.",
        },
        {
          role: "user",
          content: message.content,
        },
      ],
    });

    const reply = response.choices[0].message.content;

    // Discord me reply bhejna
    await message.reply(reply);

  } catch (error) {
    console.error(error);
    message.reply("⚠️ Error aa gaya, thodi der baad try karo.");
  }
});

client.login(process.env.DISCORD_TOKEN);