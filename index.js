const Discord = require('discord.js')
let config = require('./config.json')
const client = new Discord.Client({ partials: ["MESSAGE", "CHANNEL", "REACTION", "USER", "GUILD_MEMBER"], fetchAllMembers: true, intents: [Discord.Intents.FLAGS.GUILDS, Discord.Intents.FLAGS.GUILD_MESSAGES, Discord.Intents.FLAGS.GUILD_MEMBERS, Discord.Intents.FLAGS.GUILD_INTEGRATIONS, Discord.Intents.FLAGS.GUILD_MESSAGE_REACTIONS, Discord.Intents.FLAGS.GUILD_VOICE_STATES] })
const ascii = require("ascii-table");
let table = new ascii("╭⊱ Commandes ⊱╮");
table.setHeading("Fichiers", "Catégorie", "Status");
const fs = require('fs')
const { GiveawaysManager } = require('discord-giveaways');
const { Captcha } = require("discord.js-captcha");

const badWordsList = require("./files/badWords.json")
const helpManager = require("./models/helpManager.js")
const ticketManager = require("./models/ticketManager.js");
const ticketjson = require("./files/ticket.json");
const autorole = require("./files/autorole.json")
const autoroleManager = require("./models/autoroleManager.js");
const muteManager = require("./models/muteManager.js")
const dropjson = require("./files/drop.json")
const TempChannels = require("discord-temp-channels");
const tempChannels = new TempChannels(client);

client.on(`ready`, bot => {
    console.log("Bot ready")
    muteManager.init(bot)
})

tempChannels.registerChannel(config.tempvoc.chanId, {
    childCategory: config.tempvoc.catId,
    childAutoDeleteIfEmpty: true,
    childMaxUsers: 99,
    childFormat: (member, count) => `❰ ⚓ ❱ Salon de ${member.user.username}`
});

const captcha = new Captcha(client, {
    guildID: "953651101037637693",
    roleID: "954478914967838793",
    channelID: "958028703722532864", //optional
    sendToTextChannel: true, //optional, defaults to false
    kickOnFailure: true, //optional, defaults to true. whether you want the bot to kick the user if the captcha is failed
    caseSensitive: false, //optional, defaults to true. whether you want the captcha responses to be case-sensitive
    attempts: 3, //optional, defaults to 1. number of attempts before captcha is considered to be failed
    timeout: 30000, //optional, defaults to 60000. time the user has to solve the captcha on each attempt in milliseconds
    showAttemptCount: true, //optional, defaults to true. whether to show the number of attempts left in embed footer
    customPromptEmbed: new Discord.MessageEmbed().setTitle("Prompt"), //customise the embed that will be sent to the user when the captcha is requested
    customSuccessEmbed: new Discord.MessageEmbed().setTitle("Success"), //customise the embed that will be sent to the user when the captcha is solved
    customFailureEmbed: new Discord.MessageEmbed().setTitle("Fail"), //customise the embed that will be sent to the user when they fail to solve the captcha
});


client.giveawaysManager = new GiveawaysManager(client, {
    storage: "./database.json",
    updateCountdownEvery: 3000,
    default: {
      botsCanWin: false,
      embedColor: "#cb11c3",
      reaction: "🎉"
    }
  });



captcha.on("success", data => {
    for(let i = 0; i < config.JoinRoles.length; i++) {
        data.member.roles.add(config.JoinRoles[i])
    }
})

client.on('messageCreate', async message => {

    //bad Words
    if (badWordsList.badWords.some(word => message.content.toLowerCase().includes(word))) {
        message.channel.send({
            embeds: [new Discord.MessageEmbed()
                .setTitle("Warn-auto")
                .setDescription("‼️ ATTENTION ‼️\n Vous n'avez pas l'autorisation d'utiliser ce vocabulaire.\n**Un warn vous a été atribué automatquement.**")
                .setTimestamp()
                .setColor("DARK_RED")
            ]
        })
        message.delete()
        return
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

    //          Help Command

    if (interaction.customId == "HelpSelect") {
        helpManager.interaction(interaction, client)
    }

    //          Help Command
    //--------------------------------------
    //          tickets

    if (interaction.message.id == ticketjson.msgDefault) {
        ticketManager.create(interaction, client)
    }
    if (interaction.message.channel.parent.id == config.catTicket && interaction.customId == "Close") {
        ticketManager.confClose(interaction)
    }
    if (interaction.message.channel.parent.id == config.catTicket && interaction.customId == "Cancel") {
        interaction.message.delete()
    }
    if (interaction.message.channel.parent.id == config.catTicket && interaction.customId == "Confirm") {
        ticketManager.close(interaction, client)
    }
    if (interaction.message.channel.parent.id == config.catTicket && interaction.customId == "Save") {
        ticketManager.save(interaction, client)
    }
    if (interaction.message.channel.parent.id == config.catTicket && interaction.customId == "Delete") {
        ticketManager.delete(interaction, client)
    }


    //          tickets
    //--------------------------------------
    //          Auto Roles

    if(interaction.message.id == autorole.msg){
        autoroleManager.onInteract(interaction)
    }
})


client.on("messageReactionAdd", (reaction, member)=> {
    if(dropjson.drops.find(drop => drop.idMessage == reaction.message.id)){
        reaction.message.channel.send({embeds: [new Discord.MessageEmbed()
            .setTitle("Le gagnant est "+member.username)
        ]})
    }
})

client.on("guildMemberAdd", member => {

    captcha.present(member);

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