const Discord = require('discord.js')
const moment = require('moment')

module.exports = {
    name: "userinfo",
    description: "Avoir les information d'un joueur.",
    syntaxe: "+userinfo [member]",
    alias: "ui",

    async execute(message, args, client) {
        if (args.length == 0) {

            user = message.guild.members.cache.get(message.author.id)
            roles = user.roles.member._roles
            nmRoles = 0
            let roleslist = []
            for (let i = 0; i < roles.length; i++) {
                console.log(message.guild.roles.cache.get(roles[i]))
                roleslist.push(message.guild.roles.cache.get(roles[i]).name)
                nmRoles++
            }
            if (args.length == 0) {
                message.channel.send({
                    embeds: [new Discord.MessageEmbed()
                        .setTitle("__Information de " + user.username + "__")
                        .setColor("GREEN")
                        .addField("Pseudo :", user.user.username, true)
                        .addField("ID :", user.user.id, true)
                        .addField("Rôles : [" + nmRoles + "]", roleslist.join(", "))
                        .addField("Date d'arrivée :", moment.utc(user.user.joinedAt).format("DD/MM/YYYY | hh:mm:ss"), true)
                        .addField("Date de création :", moment.utc(user.user.createdAt).format("DD/MM/YYYY | hh:mm:ss"), true)
                        .setThumbnail(message.author.displayAvatarURL({ format: `png`, dynamic: `true` }))
                    ]
                })
            }
        } else {
            id = args[0].replace(/</g, '')
            id = id.replace(/>/g, '')
            id = id.replace(/!/g, '')
            id = id.replace(/@/g, '')

            user = message.guild.members.cache.get(id)
            roles = user.roles.member._roles
            nmRoles = 0
            let roleslist = []
            for (let i = 0; i < roles.length; i++) {
                console.log(message.guild.roles.cache.get(roles[i]))
                roleslist.push(message.guild.roles.cache.get(roles[i]).name)
                nmRoles++
            }
            message.channel.send({
                embeds: [new Discord.MessageEmbed()
                    .setTitle("__Information de " + user.username + "__")
                    .setColor("GREEN")
                    .addField("Pseudo :", user.user.username, true)
                    .addField("ID :", user.user.id, true)
                    .addField("Rôles : [" + nmRoles + "]", roleslist.join(", "))
                    .addField("Date d'arrivée :", moment.utc(user.user.joinedAt).format("DD/MM/YYYY | hh:mm:ss"), true)
                    .addField("Date de création :", moment.utc(user.user.createdAt).format("DD/MM/YYYY | hh:mm:ss"), true)
                    .setThumbnail(user.user.displayAvatarURL({ format: `png`, dynamic: `true` }))
                ]
            })

        }

    }

}