const Discord = require('discord.js')
config = require('./config.json')
const client = new Discord.Client({ partials: ["MESSAGE", "CHANNEL", "REACTION", "USER", "GUILD_MEMBER"], fetchAllMembers: true, intents: [Discord.Intents.FLAGS.GUILDS, Discord.Intents.FLAGS.GUILD_MESSAGES, Discord.Intents.FLAGS.GUILD_MEMBERS] })
const ascii = require("ascii-table");
let table = new ascii("╭⊱ Commandes ⊱╮");
table.setHeading("Fichiers", "Catégorie", "Status");
const fs = require('fs')
const badWordsList = require("./files/badWords.json")

client.on(`ready`, bot => {
    console.log("Bot ready")
})


client.on('messageCreate', async message => {

    //bad Words
    if(badWordsList.badWords.some(word => message.content.toLowerCase().includes(word))){
        message.channel.send({embeds:[new Discord.MessageEmbed()
            .setTitle("Warn-auto")
            .setDescription("‼️ ATTENTION ‼️\n Vous n'avez pas l'autorisation d'utiliser ce vocabulaire.\n**Un warn vous a été atribué automatquement.**")
            .setTimestamp()
            .setColor("DARK_RED")
        ]})
        message.delete()
    }



    if (message.author.bot) return;
    const args = message.content.trim().split(/ +/g)
    const commandName = args.shift().toLowerCase()
    var cmdName = commandName.replace(/'/g, '')
    if (!commandName.startsWith(config.prefix)) return
    const commandExecute = client.commands.get(commandName.slice(config.prefix.length))
    if (!commandExecute) return
    var bool = false
    /*client.commandsModo.forEach((cmd) => {
      if (cmdName === cmd.name && !message.member.roles.cache.has("797531724727976008")) {
        message.channel.send("Seul les membres du staff peuvent éxécuter cette commande.")
        bool = true
        return true;
      }
    })*/
    if (bool == true) return
    if (commandExecute.guildOnly || !message.guild || message.channel.type === "dm") return message.channel.send("Cette commande ne peut être utilisée que dans un serveur.");
    commandExecute.execute(message, args, client)
});



client.on("interactionCreate", async (interaction) => {
    if (interaction.customId == "HelpSelect") {
        if (interaction.values == '1') {
            let embed = new Discord.MessageEmbed()
                .setTitle("----Help----")
                .setColor("F8AA2A")
                .setDescription("Voici les information de la commande Help: \n\n`+help <Commande>`\n\n  ◉ 1/3 | Informations\n  ◉ 2/3 | Commandes utilisteurs\n  ◉ 3/3 | Commandes modérateur")
                .setTimestamp()
                .setFooter(`1/3`)
            interaction.update({ embeds: [embed] })
        }
        if (interaction.values == '2') {
            let helpUtilEmbed = new Discord.MessageEmbed()
                .setTitle("----Commandes utilisateur----")
                .setColor("#F8AA2A")
                .setTimestamp()
                .setFooter(`2/3`);
            client.commandsUtils.forEach((cmd) => {
                helpUtilEmbed.addField(
                    `**${config.prefix}${cmd.name} ${cmd.alias ? `(${cmd.alias})` : ""}**`,
                    `${cmd.description}`,
                    true
                );
            });
            interaction.update({ embeds: [helpUtilEmbed] })
        }
        if (interaction.values == '3') {
            let helpModoEmbed = new Discord.MessageEmbed()
                .setTitle("----Commandes modérateur----")
                .setColor("#F8AA2A")
                .setTimestamp()
                .setFooter(`3/3`);
            client.commandsModo.forEach((cmd) => {
                helpModoEmbed.addField(
                    `**${config.prefix}${cmd.name} ${cmd.alias ? `(${cmd.alias})` : ""}**`,
                    `${cmd.description}`,
                    true
                );
            });
            interaction.update({ embeds: [helpModoEmbed] })
        }
    }
})


client.on("guildMemberAdd", member => {
    try {
        chan = member.guild.channels.cache.get(config.channelsId.welcome)
        const attachment = new Discord.MessageAttachment("./images/welcomeBackground.gif", "background.gif")
        chan.send({
            embeds: [new Discord.MessageEmbed()
                .setTitle("Bienvenue !")
                .setColor("DARK_BLUE")
                .setDescription(`Bienvenue à <@${member.id}> ! Nous sommes à présent X ! Passe un bon moment ! Sur Moontok 🌜`)
                .setImage("attachment://background.gif")
            ], files: [attachment]
        })
    } catch {
        console.log("une erreur est survenue, Welcome channel id invalid")
    }
})
client.on("guildMemberRemove", member => {
    try {
        chan = member.guild.channels.cache.get(config.channelsId.welcome)
        const attachment = new Discord.MessageAttachment("./images/welcomeBackground.gif", "background.gif")
        chan.send({
            embeds: [new Discord.MessageEmbed()
                .setTitle("Bye 👋 !")
                .setColor("DARK_BLUE")
                .setDescription(`Au revoir ${member.user.username}... Merci d'avoir fait un tour sur notre serveur !`)
                .setImage("attachment://background.gif")
            ], files: [attachment]
        })
    } catch {
        console.log("une erreur est survenue, Welcome channel id invalid")
    }
})


// Chargement des commands


client.commands = new Discord.Collection();
client.commandsUtils = new Discord.Collection();
client.commandsModo = new Discord.Collection();
client.commandsMusic = new Discord.Collection();
const commandModoFiles = fs.readdirSync('./commands/modo').filter(file => file.endsWith('js'))
const commandUtilFiles = fs.readdirSync('./commands/utils').filter(file => file.endsWith('js'))
for (const file of commandUtilFiles) {
    const command = require(`./commands/utils/${file}`)
    client.commands.set(command.name, command);
    if (command.alias) client.commands.set(command.alias, command);
    client.commandsUtils.set(command.name, command);
    table.addRow(file, "Utile", "OK");
}
for (const file of commandModoFiles) {
    const command = require(`./commands/modo/${file}`)
    client.commands.set(command.name, command);
    if (command.alias) client.commands.set(command.alias, command);
    client.commandsModo.set(command.name, command);
    table.addRow(file, "Modération", "OK");
}


console.log(table.toString());
client.login(config.token)