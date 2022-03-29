const Discord = require('discord.js')
const autorole = require("../../files/autorole.json")
const fs = require('fs')

module.exports = {
    name: "admin-autorole",
    description: "Pour envoyer le message des autoroles.",
    command: "+admin-autorole",

    execute(message, arg, client) {

        const row = new Discord.MessageActionRow().addComponents(
            new Discord.MessageButton()
            .setCustomId("Annonce")
            .setLabel("Annonce")
            .setStyle("PRIMARY")
            .setEmoji("📣"), 
            new Discord.MessageButton()
            .setCustomId("Events")
            .setLabel("Events")
            .setStyle("PRIMARY")
            .setEmoji("🎉"), 
            new Discord.MessageButton()
            .setCustomId("Giveaway")
            .setLabel("Giveaway")
            .setStyle("PRIMARY")
            .setEmoji("🎁"), 
            new Discord.MessageButton()
            .setCustomId("Lives/Spoils")
            .setLabel("Lives/Spoils")
            .setStyle("PRIMARY")
            .setEmoji("🌙"), 
        )
        const row2 = new Discord.MessageActionRow().addComponents(
            new Discord.MessageButton()
            .setCustomId("Partenariat")
            .setLabel("Partenariat")
            .setStyle("PRIMARY")
            .setEmoji("🤝"), 
            new Discord.MessageButton()
            .setCustomId("Vote")
            .setLabel("Vote")
            .setStyle("PRIMARY")
            .setEmoji("🗳️"), 
        )
        message.channel.send({embeds: [new Discord.MessageEmbed()

            .setTitle("Auto Rôle de MoonBlock")
            .setDescription(`Les auto-rôles sont là pour vous notifier en fonction de vos choix.
        📣・@(📌)𝙽𝚘𝚝𝚒𝚏𝚜 𝙰𝚗𝚗𝚘𝚗𝚌𝚎𝚜
        🎉・@(📌)𝙽𝚘𝚝𝚒𝚏𝚜 𝙴𝚟𝚎𝚗𝚝𝚜
        🎁・@(📌)𝙽𝚘𝚝𝚒𝚏𝚜 𝙶𝚒𝚟𝚎𝚊𝚠𝚊𝚢
        🌙・@(📌)𝙽𝚘𝚝𝚒𝚏𝚜 𝙻𝚒𝚟𝚎𝚜/𝚂𝚙𝚘𝚒𝚕𝚜
        🤝・@(📌)𝙽𝚘𝚝𝚒𝚏𝚜 𝙿𝚊𝚛𝚝𝚎𝚗𝚊𝚛𝚒𝚊𝚝  
        🗳️・@(📌)𝙽𝚘𝚝𝚒𝚏𝚜 𝚅𝚘𝚝𝚎`)
            .setColor("DARK_BLUE")
            .setFooter("Staff de MoonBlock")

        ], components: [row, row2]}).then(msg => {
            
            autorole.msg = msg.id
            let data = JSON.stringify(autorole);
            fs.writeFileSync('files/autorole.json', data, (err) => {
              if (err) throw err;
            });
        })
        message.delete();
    }
}