const Discord = require('discord.js')
const muteManager = require("../../models/muteManager.js")
const ms = require('ms');

module.exports = {
    name: "tempmute",
    description: "Reduire au silance un membre avec un temps précis",
    syntaxe: "+mute <member> <time> [reason]",

    async execute(message, args, client) {

        if(args.length == 0) return message.channel.send("Merci de spécifier le membre. `+mute <member> <time> [reason]`")
        id = args[0].replace(/</g, '')
        id = id.replace(/>/g, '')
        id = id.replace(/!/g, '')
        id = id.replace(/@/g, '')
        user = message.guild.members.cache.get(id)
        reason = msg = args.splice(2).join(" ")
        muteManager.tempmute(message.channel, user, reason, message.author, ms(args[1]))
    }

}