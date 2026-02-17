const Discord = require('discord.js');
const { config } = require('dotenv');

config(); // Load environment variables from .env file

const client = new Discord.Client();

client.once('ready', () => {
    console.log('Ready!');
});

client.on('message', message => {
    // Command prefix
    if (!message.content.startsWith('!') || message.author.bot) return;

    const args = message.content.slice(1).trim().split(/ +/);
    const command = args.shift().toLowerCase();

    // Example command
    if (command === 'balance') {
        message.channel.send(`Your balance is: ${Math.floor(Math.random() * 100)} coins!`);
    }
});

// Log in to Discord with your app's token
client.login(process.env.DISCORD_TOKEN);