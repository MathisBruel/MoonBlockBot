const Discord = require('discord.js')
ticketjson = require("../../files/ticket.json")
const fs = require("fs")
const Buffer = require("buffer")


module.exports = {
    name: "admin-ticket",
    description: "Pour envoyer le message de ticket.",
    command: "+admin-ticket",

    execute(message, arg, client) {
        
        const row = new Discord.MessageActionRow().addComponents(
            new Discord.MessageButton()
            .setCustomId("Support")
            .setLabel("Support")
            .setStyle("PRIMARY")
            .setEmoji("👮"), 
            new Discord.MessageButton()
            .setCustomId("Recrutement")
            .setLabel("Recrutement")
            .setStyle("PRIMARY")
            .setEmoji("📖"), 
            new Discord.MessageButton()
            .setCustomId("Administration")
            .setLabel("Administration")
            .setStyle("PRIMARY")
            .setEmoji("👑")
        )
        message.channel.send({
            embeds: [new Discord.MessageEmbed()
                .setColor("#a4b95b")
                .setDescription("**Les ticket sont un moyen pour nous de pouvoir avoir nous entretenir le <@&954477787673157632> et les joueur tout cela sans encombré les MP de notre staff.\nC'est un moyen aussi de pouvoir très rapidement contacter le staff en cas de problème.**")
                .addField("↬ Support: 👮", `Vous pouvez nous soumettre une question,
                Nous informer de quelque chose qui n'a pas à avoir lieu,
                Nous report une personne sur le discord/en jeux:
                👉  Cheat/Abu de pouvoir/Mot inapproprié...`)
                .addField("↬ Recrutement: 📖", `Vous pouvez nous faire part de votre demande de recrutement par ticket,
                En respectent les consignes dans <#954486876146913331> `)
                .addField("↬ Administration: 👑",
                    `Vous pouvez nous contactez par ticket pour parler avec notre <@&954477787673157632>,
                    Pour faire une demande de partenariat
                    Pour discuter de choses important.`)
                .setTimestamp()
                .setFooter("Cordialement, l'équipe du Staff")

            ], components: [row]
        }
        ).then(msg => {
            ticketjson.msgDefault = msg.id
            let data = JSON.stringify(ticketjson);
            fs.writeFileSync('files/ticket.json', data, (err) => {
                if (err) throw err;
            });
        })
        message.delete()
    }
}