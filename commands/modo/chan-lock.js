const Discord = require('discord.js')
const chanlock = require("../../files/chanlock.json")
const config = require('../../config.json')
const fs = require("fs")

module.exports = {
    name: "chan-lock",
    description: "Pour fermer le channel aux membres",
    syntaxe: "+chan-lock",

    async execute(message, args, client) {
        if (chanlock.chanlock.some(json => json.chanId == message.channel.id)) {
            // un lock
            const chanlock2 = chanlock.chanlock.find(json => json.chanId == message.channel.id)
            message.channel.permissionOverwrites.set(chanlock2.permissionAfterLock)
            message.channel.send({
                embeds: [new Discord.MessageEmbed()
                    .setTitle("Lock Channel")
                    .setFooter("Staff de MoonBlock")
                    .setColor("#15d66d")
                    .setTimestamp()
                    .setImage("https://img.freepik.com/free-vector/padlocks-lock-open-lock-closed-icons-isolated-clipart_101884-666.jpg")
                    .setDescription("Le channel a bien été un-lock par " + message.author.username)
                ]
            })

            var searchField = "chanId";
            var searchVal = message.channel.id;
            var id;
            for (var i = 0; i < chanlock.chanlock.length; i++) {
                if (chanlock.chanlock[i][searchField] == searchVal) {
                    id = i;
                }
            }
            chanlock.chanlock.splice(id, 1);
            let data = JSON.stringify(chanlock);
            fs.writeFileSync('files/chanlock.json', data, (err) => {
                if (err) throw err;
            });

        } else {
            // lock 
            permsList = []
            message.channel.permissionOverwrites.cache.forEach(perm => {
                message.channel.permissionOverwrites.edit(perm.id, {
                    "SEND_MESSAGES": false
                })
                permsList.push({
                    id: perm.id,
                    deny: perm.deny,
                    allow: perm.allow,
                })
            })

            for (let i = 0; i < message.channel.permissionOverwrites.length; i++) {
                permsList.push({
                    id: message.channel.permissionOverwrites[i].id,
                    allow: message.channel.permissionOverwrites[i].allow,
                    deny: message.channel.permissionOverwrites[i].deny

                })
            }
            json = {
                "chanId": message.channel.id,
                "permissionAfterLock": message.channel.permissionOverwrites.cache.toJSON()
            }
            chanlock.chanlock.push(json)
            let data = JSON.stringify(chanlock);
            fs.writeFileSync('files/chanlock.json', data, (err) => {
                if (err) throw err;
            });

            message.channel.permissionOverwrites.set(permsList)
            message.channel.send({
                embeds: [new Discord.MessageEmbed()
                    .setTitle("Lock Channel")
                    .setFooter("Staff de MoonBlock")
                    .setColor("#15d66d")
                    .setTimestamp()
                    .setImage("https://img.freepik.com/free-vector/padlocks-lock-open-lock-closed-icons-isolated-clipart_101884-666.jpg")
                    .setDescription("Le channel a été lock par " + message.author.username)
                ]
            })
        }
    }

}
