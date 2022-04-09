const Discord = require('discord.js')
const chanlock = require("../../files/chanlock.json")
const config = require('../../config.json')
const fs = require("fs")

module.exports = {
    name: "unban",
    description: "Pour de-ban un membre du serveur.",
    syntaxe: "+unban <memberId>",

    async execute(message, args, client) {
        if(args.length == 0){
            message.channel.send("Merci de spécifier l'id du membre qu'il faut de-ban après la commande. `+unban <memberId>`")
            return;
        }
        message.guild.members.unban(args[0]).then(user => {
            message.channel.send({embeds: [new Discord.MessageEmbed()
                .setTitle("Unban")
                .setColor("#705722")
                .setFooter("Staff de MoonBlock")
                .setTimestamp()
                .setDescription("Le membre <@"+id+"> viens d'être de-bannis du serveur !")
            
            ]})
        }).catch(err => {
            message.channel.send({embeds: [new Discord.MessageEmbed()
                .setTitle("Unban ERROR")
                .setColor("#705722")
                .setFooter("Staff de MoonBlock")
                .setTimestamp()
                .setDescription("Une erreur est survenue, le membre est introuvable ou n'est pas bannis.")
            
            ]})
        })

        message.delete();
    }


}
