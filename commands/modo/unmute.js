const Discord = require('discord.js')
const muteManager = require("../../models/muteManager.js")

module.exports = {
    name: "unmute",
    description: "De-mute un membre",
    syntaxe: "+unmute <member>",

    async execute(message, args, client) {

        if(args.length == 0) return message.channel.send("Merci de spécifier le membre. `+mute <member>`")
        id = args[0].replace(/</g, '')
        id = id.replace(/>/g, '')
        id = id.replace(/!/g, '')
        id = id.replace(/@/g, '')
        user = message.guild.members.cache.get(id)
        muteManager.unmute(message.channel, user, message.author).then(resp => {
            if(resp == false){
                message.channel.send({embeds:[new Discord.MessageEmbed()
                    .setTitle("Mute")
                    .setDescription(`Une erreur est survenue, ${user.user.username} n'est pas réduit au silance !`)
                    .setTimestamp()
                    .setFooter("Staff de MoonBlock")
                    .setColor("#b40b0b")

                ]})
            }
        })
    }

}