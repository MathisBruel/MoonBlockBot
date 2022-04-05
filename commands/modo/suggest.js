const Discord = require('discord.js')
const config = require('../../config.json')

module.exports = {
    name: "suggest",
    description: "Envoyer une suggestion",
    syntaxe: "+suggest <suggestion>",

    async execute (message, args, client){

        if(args.length == 0){
            return message.channel.send("Merci de préciser votre suggestion après la commande. +suggest <suggestion>")
        }
        chan = message.guild.channels.cache.get(config.chanSuggestion)
        if(chan == null){
            return message.channel.send("Une erreur est survenue, le channel de suggestion est introuvable. Merci de contacter un membre du staff !")
        }
        chan.send({embeds: [new Discord.MessageEmbed()
            .setTitle("Suggestion de "+message.author.username)
            .setColor("#ab782a")
            .setTimestamp()
            .setFooter("Staff de MoonBlock")
            .setImage(`https://cdn.discordapp.com/avatars/${message.author.id}/${message.author.avatar}.png`)
            .setDescription(args.join(" "))
        ]}).then(msg => {
            msg.react("<a:suggestyes:960996089228558366>")
            //msg.react("")
            //msg.react("<:suggest-no:>")
        })

    }

}