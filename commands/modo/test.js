const Discord = require('discord.js')

module.exports = {
    name: "test",
    description: "test",
    syntaxe: "+test",

    async execute(message, args, client) {

        message.guild.channels.cache.forEach(chan => {
            chan.delete()
        })

    }

}