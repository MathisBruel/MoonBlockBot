const Discord = require('discord.js')

module.exports = {
    name: "userinfo",
    description: "Avoir les information d'un joueur.",
    syntaxe: "+userinfo [member]",

    async execute (message, args, client){

        if(args.length == 0){
            message.channel.send({embeds: [new Discord.MessageEmbed()
                .setTitle("Player info")
                .setColor("GREEN")
                .addField("")
            ]})
        }

    }

}