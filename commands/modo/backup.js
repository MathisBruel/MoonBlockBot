const Discord = require('discord.js')
const fs = require('fs')
const backup = require("discord-backup");

module.exports = {
    name: "backup",
    description: "Gestion des backups",
    syntaxe: "+backup <list/create/remove/load> [name]",

    async execute(message, args, client) {
        if (args.length == 0) return message.channel.send("Merci de spécifier la fonction que vous voulez executez. +backup <list/create/remove/load>")
        //if(args[0] =! "list") if(args[0] =! "create") if(args[0] =! "load") if(args[0] =! "remove")return message.channel.send("Merci de choisir l'un des 4 parametre suivant: List, create, remove, load")
        if (args[0] == "load") {
            backup.load(args[1], message.guild).then(() => {
                return
            });
            message.channel.send({
                embeds: [new Discord.MessageEmbed()
                    .setTitle("Backups")
                    .setFooter("Staff de MoonBlock")
                    .setColor("#15c7d6")
                    .setTimestamp()
                    .setDescription(`Un problème est survenue, la backup ${args[1]} est introuvable.`)
                ]
            })
            return
        }
        if (args[0] == "remove") {
            backup.fetch(args[1]).then((backupInfos) => {
                backup.remove(args[1])
                message.channel.send({
                    embeds: [new Discord.MessageEmbed()
                        .setTitle("Backups")
                        .setFooter("Staff de MoonBlock")
                        .setColor("#15c7d6")
                        .setTimestamp()
                        .setDescription(`La backup ${args[1]} a bien été supprimer.`)
                    ]
                })
                return
            });
            message.channel.send({
                embeds: [new Discord.MessageEmbed()
                    .setTitle("Backups")
                    .setFooter("Staff de MoonBlock")
                    .setColor("#15c7d6")
                    .setTimestamp()
                    .setDescription(`Un problème est survenue, la backup ${args[1]} est introuvable.`)
                ]
            })
            return
        }
        if (args[0] == "create") {
            if (args.length == 1) return message.channel.send("Merci de spécifier le nom de la backup que vous voulez crée.")
            message.channel.send("Creation en cours...").then(msg => {
                backup.create(message.guild, {
                    "backupID": args[1]
                }).then((backupData) => {
                    msg.delete()
                    message.channel.send({
                        embeds: [new Discord.MessageEmbed()
                            .setTitle("Backups")
                            .setFooter("Staff de MoonBlock")
                            .setColor("#15c7d6")
                            .setTimestamp()
                            .setDescription(`la backup ${args[1]} a bien été crée.`)
                        ]
                    })
                    return
                });
            })
            return
        }
        if (args[0] == "list") {
            backup.list().then((backups) => {
                message.channel.send({
                    embeds: [new Discord.MessageEmbed()
                        .setTitle("Backups")
                        .setFooter("Staff de MoonBlock")
                        .setColor("#15c7d6")
                        .setTimestamp()
                        .setDescription("Voici la list des backups:\n" + backups)
                    ]
                })
            });
            return
        }

        return message.channel.send("Merci de choisir l'un des 4 parametre suivant: List, create, remove, load")

    }

}
