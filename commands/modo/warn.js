const Discord = require('discord.js')
const wait = require("timers/promises").setTimeout;
const warnManager = require('../../models/warnManager.js')

module.exports = {
    name: "warn",
    description: "Avertire un membre",
    syntaxe: "+warn <member> <reason>",

    async execute (message, args, client){

        if(args.length < 2) return message.channel.send("Merci de spécifier le membre et la raison. `+warn <member> <reason>`")
        id = args[0].replace(/</g, '')
        id = id.replace(/>/g, '')
        id = id.replace(/!/g, '')
        id = id.replace(/@/g, '')
        user = message.guild.members.cache.get(id).user
        reason = msg = args.splice(1).join(" ")
        warnManager.warn(message, user, reason, message.author)
    }


    
}
