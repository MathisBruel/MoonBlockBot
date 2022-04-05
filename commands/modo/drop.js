const Discord = require('discord.js')
const dropjson = require("../../files/drop.json")
const fs = require('fs')

module.exports = {
    name: "drop",
    description: "Faire un drop",
    syntaxe: "+drop <gift>",

    async execute(message, args, client) {

        if (args.length == 0) return message.channel.send("Merci de spécifier le cadeau après la commande. `+drop <gift>`")
        message.channel.send({
            embeds: [new Discord.MessageEmbed()
                .setTitle("Un nouveau drop sur le serveur !")
                .setColor("#da33d0")
                .setFooter("Staff de MoonBlock")
                .setTimestamp()
                .setDescription(`${message.author.username} vien de crée un drop ! A gagner: ${args.join(" ")}\nSeul un gagnant ! Le plus vite à coher la réaction .... gagne le prix !`)
            ]
        }).then(msg => {
            msg.react("<a:suggestyes:961003940923715654>")
            dropjson.drops.push({
                "idMessage": msg.id,
                "Gift": args.join(" ")
            })
            let data = JSON.stringify(dropjson);
            fs.writeFileSync('files/drop.json', data, (err) => {
                if (err) throw err;
            });
        })
    }

}