const Discord = require('discord.js')

module.exports = {
    name: "ban",
    description: "Pour bannir quelqu'un indéfiniment",
    command: "+ban <membre> [raison]",

    execute(message, args, client) {
        if (args.length == 0) {
            message.channel.send("Merci de spécifier le membre que vous voulez bannir après la commande. `+ban <membre> [raison]`")
            return;
        }
        id = args[0].replace(/</g, '')
        id = id.replace(/>/g, '')
        id = id.replace(/!/g, '')
        id = id.replace(/@/g, '')


        user = message.guild.members.cache.get(id)

        if (args.length == 1) {
            try {
                user.send({
                    embeds: [new Discord.MessageEmbed()
                        .setColor('#d90000')
                        .setTitle("Bannisement")
                        .setDescription("Vous avez été bannis par " + message.author.username + " du serveur " + message.guild.name)
                        .setThumbnail(message.author.displayAvatarURL({ format: `png`, dynamic: `true` }))
                        .setTimestamp()
                        .setFooter(`Staff de MoonBlock`)
                    ]
                })
            } catch (err) { }
            setTimeout(() => {
                message.guild.members.ban(id, {
                    reason: "Vous avez été bannis par un modérateur."
                }).then((member) => {
                    message.channel.send({
                        embeds: [new Discord.MessageEmbed()
                            .setColor('#d90000')
                            .setTitle("Bannisement")
                            .setDescription(member.username + " à bien été bannis sans raison précis.")
                            .setThumbnail(message.author.displayAvatarURL({ format: `png`, dynamic: `true` }))
                            .setTimestamp()
                            .setFooter(`Staff de MoonBlock`)

                        ]
                    })
                })
            }, 1000);
        }
        if (args.length >= 2) {
            try {
                user.send({
                    embeds: [new Discord.MessageEmbed()
                        .setColor('#d90000')
                        .setTitle("Bannisement")
                        .setDescription("Vous avez été bannis par " + message.author.username + " du serveur " + message.guild.name + " pour raison: \n" + args.splice(1).join(" "))
                        .setThumbnail(message.author.displayAvatarURL({ format: `png`, dynamic: `true` }))
                        .setTimestamp()
                        .setFooter(`Staff de MoonBlock`)
                    ]
                })
            } catch (e) { }
            setTimeout(() => {
                message.guild.members.ban(id, {
                    reason: args.splice(1).join(" ")
                }).then((member) => {
                    message.channel.send({
                        embeds: [new Discord.MessageEmbed()
                            .setColor('#d90000')
                            .setTitle("Bannisement")
                            .setDescription(member.username + " à bien été bannis pour la raison: \n" + args.splice(1).join(" "))
                            .setThumbnail(message.author.displayAvatarURL({ format: `png`, dynamic: `true` }))
                            .setTimestamp()
                            .setFooter(`Staff de MoonBlock`)

                        ]
                    })
                })
            }, 1000);

        }
        message.delete()
    }
}