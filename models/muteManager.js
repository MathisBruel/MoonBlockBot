const Discord = require('discord.js')
let mutejson = require("../files/mute.json")
const config = require('../config.json')
const fs = require('fs')
const schedule = require('node-schedule');

module.exports = {



    async init(guild) {
        mutejson.tempmutes.forEach(data => {
            if (data.unmuteDate <= new Date().getMilliseconds()) {
                this.unmute2(data.id, guild)
                return
            }
            this.tempUnBan(data.unmuteDate, data.id, guild)
        })

    },




    async mute(chan, member, reason, modo) {

        if (mutejson.mutes.some(mute => mute.id == member.id)) {
            chan.send({
                embeds: [new Discord.MessageEmbed()
                    .setTitle("Mute")
                    .setDescription(`${member.user.username} à déjà été reduit au silance le ${mutejson.mutes.find(mute => mute.id == member.id).date} \nPar ${mutejson.mutes.find(mute => mute.id == member.id).modo}\nPour raison: ${mutejson.mutes.find(mute => mute.id == member.id).reason}`)
                    .setTimestamp()
                    .setFooter("Staff de MoonBlock")
                    .setColor("#893b49")
                ]
            })
            return
        }

        try {
            member.send({
                embeds: [new Discord.MessageEmbed()
                    .setTitle("Mute")
                    .setDescription("Vous avez été réduit au silance indefiniment sur le serveur MoonBloc.\nRaison: " + reason + "\nPar: " + modo.username)
                    .setTimestamp()
                    .setFooter("Staff de MoonBlock")
                    .setColor("#6e1173")
                ]
            })
        } catch { }
        chan.send({
            embeds: [new Discord.MessageEmbed()
                .setTitle("Mute")
                .setDescription(`${member.user.username} à été reduit au silance indefiniment sur le serveur.\nRaison: ` + reason + "\nPar: " + modo.username)
                .setTimestamp()
                .setFooter("Staff de MoonBlock")
                .setColor("#6e1173")
            ]
        })
        member.roles.add(config.muteRole)
        id = member.user.id
        modousername = modo.username
        var now = new Date();
        var annee = now.getFullYear();
        var mois = now.getMonth() + 1;
        var jour = now.getDate();
        var heure = now.getHours();
        var minute = now.getMinutes();
        membername = member.name
        let json = {
            "id": id,
            "memberName": membername,
            "modo": modousername,
            "reason": reason,
            "date": jour + "/" + mois + "/" + annee + " " + heure + ":" + minute,

        }
        mutejson.mutes.push(json)
        let data = JSON.stringify(mutejson);
        fs.writeFileSync('files/mute.json', data, (err) => {
            if (err) throw err;
        });

    },

    async tempmute(chan, member, reason, modo, time) {


        var now = new Date();
        var annee = now.getFullYear();
        var mois = now.getMonth() + 1;
        var jour = now.getDate();
        var heure = now.getHours();
        var minute = now.getMinutes();
        membername = member.name
        unmuteDate = new Date().setMilliseconds(now.getMilliseconds() + time)

        if (mutejson.mutes.some(mute => mute.id == member.id)) {
            chan.send({
                embeds: [new Discord.MessageEmbed()
                    .setTitle("Mute")
                    .setDescription(`${member.user.username} à déjà été reduit au silance le ${mutejson.mutes.find(mute => mute.id == member.id).date} \nPar ${mutejson.mutes.find(mute => mute.id == member.id).modo}\nPour raison: ${mutejson.mutes.find(mute => mute.id == member.id).reason}\nJusqu'au: ${unmuteDate}`)
                    .setTimestamp()
                    .setFooter("Staff de MoonBlock")
                    .setColor("#893b49")
                ]
            })
            return
        }

        try {
            member.send({
                embeds: [new Discord.MessageEmbed()
                    .setTitle("Mute")
                    .setDescription("Vous avez été réduit au silance indefiniment sur le serveur MoonBloc.\nRaison: " + reason + "\nPar: " + modo.username)
                    .setTimestamp()
                    .setFooter("Staff de MoonBlock")
                    .setColor("#6e1173")
                ]
            })
        } catch { }
        chan.send({
            embeds: [new Discord.MessageEmbed()
                .setTitle("Mute")
                .setDescription(`${member.user.username} à été reduit au silance indefiniment sur le serveur.\nRaison: ` + reason + "\nPar: " + modo.username)
                .setTimestamp()
                .setFooter("Staff de MoonBlock")
                .setColor("#6e1173")
            ]
        })
        member.roles.add(config.muteRole)
        id = member.user.id
        modousername = modo.username
        console.log("time: " + time)
        console.log("+:" + now.getMilliseconds() + time)
        console.log("unmutedate:" + unmuteDate)
        let json = {
            "id": id,
            "memberName": membername,
            "modo": modousername,
            "reason": reason,
            "date": jour + "/" + mois + "/" + annee + " " + heure + ":" + minute,
            "unmuteDate": unmuteDate

        }
        mutejson.tempmutes.push(json)
        let data = JSON.stringify(mutejson);
        fs.writeFileSync('files/mute.json', data, (err) => {
            if (err) throw err;
        });
        this.tempUnBan(unmuteDate)
    },

    async unmute(chan, member, modo, guild) {
        member.roles.remove(config.muteRole)
        for (let i = 0; i < mutejson.mutes.length; i++) {
            if (mutejson.mutes[i].id == member.id) {
                mutejson.mutes.splice(i, 1)
                let data = JSON.stringify(mutejson);
                fs.writeFileSync('files/mute.json', data, (err) => {
                    if (err) throw err;
                });
                chan.send({
                    embeds: [new Discord.MessageEmbed()
                        .setTitle("Mute")
                        .setDescription(`${member.user.username} à été de-mute par ${modo.username}`)
                        .setTimestamp()
                        .setFooter("Staff de MoonBlock")
                        .setColor("#6e1173")
                    ]
                })
                try {
                    user.send({
                        embeds: [new Discord.MessageEmbed()
                            .setTitle("Mute")
                            .setDescription(`vous avez été de-mute par ${modo.username} sur MoonBlock`)
                            .setTimestamp()
                            .setFooter("Staff de MoonBlock")
                        ]
                    })
                } catch { }
                return true
            }
        }
        for (let i = 0; i < mutejson.tempmutes.length; i++) {
            if (mutejson.tempmutes[i].id == member.id) {

                chan.send({
                    embeds: [new Discord.MessageEmbed()
                        .setTitle("Mute")
                        .setDescription(`${member.user.username} à été de-mute par ${modo.username}`)
                        .setTimestamp()
                        .setFooter("Staff de MoonBlock")
                        .setColor("#6e1173")
                    ]
                })
                try {
                    user.send({
                        embeds: [new Discord.MessageEmbed()
                            .setTitle("Mute")
                            .setDescription(`vous avez été de-mute par ${modo.username} sur MoonBlock`)
                            .setTimestamp()
                            .setFooter("Staff de MoonBlock")
                        ]
                    })
                } catch { }
                mutejson.tempmutes.splice(i, 1)
                let data = JSON.stringify(mutejson);
                fs.writeFileSync('files/mute.json', data, (err) => {
                    if (err) throw err;
                });
                try { guild.members.cache.get(member).roles.remove(config.muteRole) } catch { }
                return true
            }
        }
        return false
    },
    async unmute2(member, guild) {
        for (let i = 0; i < mutejson.tempmutes.length; i++) {
            if (mutejson.tempmutes[i].id == member.id) {
                try { guild.members.cache.get(member).roles.remove(config.muteRole) } catch { }
                try {
                    guild.members.cache.get(member).send({
                        embeds: [new Discord.MessageEmbed()
                            .setTitle("Mute")
                            .setDescription(`vous avez été de-mute automatiquement après votre tempmute sur MoonBlock`)
                            .setTimestamp()
                            .setFooter("Staff de MoonBlock")
                        ]
                    })
                } catch { }
                mutejson.tempmutes.splice(i, 1)
                let data = JSON.stringify(mutejson);
                fs.writeFileSync('files/mute.json', data, (err) => {
                    if (err) throw err;
                });
                return true
            }
        }
        return false
    },

    async tempUnBan(date, member, guild) {
        schedule.scheduleJob(date, function () {
            for (let i = 0; i < mutejson.tempmutes.length; i++) {
                if (mutejson.tempmutes[i].id == member) {
                    try { guild.members.cache.get(member).roles.remove(config.muteRole) } catch { }
                    try {
                        guild.members.cache.get(member).send({
                            embeds: [new Discord.MessageEmbed()
                                .setTitle("Mute")
                                .setDescription(`vous avez été de-mute automatiquement après votre tempmute sur MoonBlock`)
                                .setTimestamp()
                                .setFooter("Staff de MoonBlock")
                            ]
                        })
                    } catch { }
                    mutejson.tempmutes.splice(i, 1)
                    let data = JSON.stringify(mutejson);
                    fs.writeFileSync('files/mute.json', data, (err) => {
                        if (err) throw err;
                    });
                }
            }
        });
    }
}