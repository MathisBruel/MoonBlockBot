const Discord = require('discord.js')
const muteManager = require("../../models/muteManager.js")

module.exports = {
    name: "mute",
    description: "Reduire au silance un membre",
    syntaxe: "+mute <member> [reason]",

    async execute(message, args, client) {

        if(args.length == 0) return message.channel.send("Merci de spécifier le membre. `+mute <member> [reason]`")
        id = args[0].replace(/</g, '')
        id = id.replace(/>/g, '')
        id = id.replace(/!/g, '')
        id = id.replace(/@/g, '')
        user = message.guild.members.cache.get(id)
        reason = msg = args.splice(1).join(" ")
        muteManager.mute(message.channel, user, reason, message.author)
    }

}