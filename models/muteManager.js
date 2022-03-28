const Discord = require('discord.js')
let mutejson = require("../files/mute.json")
const config = require('../config.json')

module.exports = {
    async mute(chan, member, reason, modo) {
        try {
            member.send(new Discord.MessageEmbed()
                .setTitle("Mute")
                .setDescription("Vous avez été réduit au silance indefiniment sur le serveur MoonBloc.\nRaison: " + reason + "\nPar: " + modo.username)
                .setTimestamp()
                .setFooter("Staff de MoonBlock")
                .setColor("#6e1173")
            )
        } catch { }
        chan.send(new Discord.MessageEmbed()
            .setTitle("Mute")
            .setDescription(`${member.username} à été reduit au silance indefiniment sur le serveur.\nRaison: `+reason+"\nPar: "+modo.username)
            .setTimestamp()
            .setFooter("Staff de MoonBlock")
            .setColor("#6e1173")
        )
        member.roles.add(config.muteRole)
        mutejson.members.push(member.id)
    },

    async tempmute(chan, member, reason, modo, time) {

    },

    async unmute(chan, member) {
        if(mutejson.members.find(member.id)){

            chan.send(new Discord.MessageEmbed()
            .setTitle("Mute")
            .setDescription(`${member.username} à été reduit au silance indefiniment sur le serveur.\nRaison: `+reason+"\nPar: "+modo.username)
            .setTimestamp()
            .setFooter("Staff de MoonBlock")
            .setColor("#6e1173"))

            return true
        }else return false
    }
}