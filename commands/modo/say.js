const Discord = require('discord.js')

module.exports = {
    name: "say",
    description: "Envoyer un message",
    syntaxe: "+say <message>",

    async execute(message, args, client) {

        if(args.length == 0) return message.channel.send("Merci de spécifier le message. `+say <message>`")
        console.log(args)
        const msg = args.splice(0).join(" ")
        message.channel.send(msg)
        message.delete()

    }

}