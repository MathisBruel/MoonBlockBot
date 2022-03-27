const Discord = require('discord.js')


module.exports = {
    name: "ping",
    description: "Savoir la latence du bot",
    syntaxe: "+ping",

    async execute (message, args, client){
        message.channel.send(`🏓 La latance du bot est de ${Math.round(client.ws.ping)}ms`)
    }

}