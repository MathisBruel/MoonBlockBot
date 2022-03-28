const Discord = require('discord.js')
const moment = require('moment')

module.exports = {
    name: "serverinfo",
    description: "Avoir les information du serveur.",
    syntaxe: "+serverinfo",
    alias: "si",

    async execute(message, args, client) {
            user = message.guild.members.cache.get(message.author.id)
            roles = user.roles.member._roles
            nmRoles = 0
            let roleslist = []
            for (let i = 0; i < roles.length; i++) {
                roleslist.push(message.guild.roles.cache.get(roles[i]).name)
                nmRoles++
            }
            if (args.length == 0) {
                message.channel.send({
                    embeds: [new Discord.MessageEmbed()
                        .setTitle("__Information du serveur MoonBlock__")
                        .setColor("GREEN")
                        .addField("Propriétaire :", message.guild.members.cache.get(message.guild.ownerId).user.username.toString(), true)
                        .addField("ID :", message.guild.id, true)
                        .addField("Utilisateur(s) :", message.guild.memberCount.toString(), true)
                        .addField("Bot(s) :", "0", true)
                        .addField("Role(s) :", (message.guild.roles.cache.size - 1).toString(), true)
                        .addField("Boost(s) :", "0")
                        .addField("Niveau de vérification :", message.guild.verificationLevel, true) 
                        .addField("Date de création :", message.guild.createdAt.toString(), false)
                        .setThumbnail(message.author.displayAvatarURL({ format: `png`, dynamic: `true` }))
                    ]
                })
            }
    }

}