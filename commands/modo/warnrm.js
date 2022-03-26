const Discord = require('discord.js')
const wait = require("timers/promises").setTimeout;
const warnManager = require('../../models/warnManager.js')

module.exports = {
    name: "warnrm",
    description: "Retiré un avertissement d'un joueur",
    syntaxe: "+warnrm <member> <idWarn>",

    async execute (message, args, client){

        if(args.length != 2) return message.channel.send("Merci de spécifier le membre et la raison. `+warnrm <member> <idWarn>`")
        id = args[0].replace(/</g, '')
        id = id.replace(/>/g, '')
        id = id.replace(/!/g, '')
        id = id.replace(/@/g, '')
        user = message.guild.members.cache.get(id).user
        idwarn = args.splice(1).join(" ")
        warnManager.remove(id, idwarn).then(resp => {
            if(resp == true){
                message.channel.send({embeds:[new Discord.MessageEmbed()
                    .setTitle("Avertissement suprimé")
                    .setDescription("L'avertissement numero "+idwarn+" de "+user.username+" à bien été suprimé !")
                    .setFooter("Staff de MoonBlock")
                    .setColor("#1692e3")
                    .setTimestamp()
                ]})
            }else{
                message.channel.send({embeds:[new Discord.MessageEmbed()
                    .setTitle("Avertissement suprimé")
                    .setDescription("L'avertissement numero "+idwarn+" de "+user.username+" n'a pas été trouver. \nPour voir la liste des avertissement d'un joueur: `+warnlist <member>`")
                    .setFooter("Staff de MoonBlock")
                    .setColor("#b86b52")
                    .setTimestamp()
                ]})
            }
        })
    }


    
}
