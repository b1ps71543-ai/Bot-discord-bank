// Discord Bank Bot

const Discord = require('discord.js');
const client = new Discord.Client();

const CURRENT_DATE = new Date().toUTCString();
const USER_LOGIN = 'b1ps71543-ai';

client.on('ready', () => {
    console.log(`Logged in as ${client.user.tag}!`);
});

client.on('message', message => {
    if (message.content === '!info') {
        message.channel.send(`Current Date and Time (UTC): ${CURRENT_DATE}`);
        message.channel.send(`Current User's Login: ${USER_LOGIN}`);
    }
});

client.login('YOUR_BOT_TOKEN');