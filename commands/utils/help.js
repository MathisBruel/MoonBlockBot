const Discord = require('discord.js')


module.exports = {
  name: "help",
  description: "Affiches toutes les commandes disponible.",
  command: "+help [commande]",

  execute(message, arg, client) {

    let args = arg.splice(0).join(" ");
    if (args == "") {

      let embed = new Discord.MessageEmbed()
        .setTitle("----Help----")
        .setColor("F8AA2A")
        .setDescription("Voici les information de la commande Help: \n\n`+help <Commande>`\n\n  ◉ 1/3 | Informations\n  ◉ 2/3 | Commandes utilisteurs\n  ◉ 3/3 | Commandes modérateur")
        .setTimestamp()
        .setFooter(`1/4`)

      let row = new Discord.MessageActionRow()
        .addComponents(
          new Discord.MessageSelectMenu()
            .setCustomId('HelpSelect')
            .setPlaceholder('Selectionnez votre page')
            .addOptions([
              {
                label: 'Information',
                description: "Page d'information",
                value: '1',
              },
              {
                label: 'Utils',
                description: 'Commandes utilitaire',
                value: '2',
              },
              {
                label: 'Modo',
                description: 'Commande pour les modérateur',
                value: '3',
              },
            ]),
        );

      message.reply({ embeds: [embed], components: [row] })
    } else {
      let bool = 0
      client.commandsUtils.forEach((cmd) => {
        if (cmd.name == args.split(" ")[0]) {

          let embed = new Discord.MessageEmbed()
            .setTitle("Help +" + cmd.name)
            .addField("Description: ", cmd.description, true)
            .addField("Syntaxe: ", "`" + cmd.command + "`", true)
            .addField("Catégory: ", "🖋️ Utils 🖋️", true)
            .setColor("F8AA2A")

          if (cmd.alias) {
            embed.addField("Alias :", "`'" + cmd.alias + "`", true)
          }
          message.channel.send({ embeds: [embed] })

          bool = 1
        }
      })

      client.commandsModo.forEach((cmd) => {
        if (cmd.name == args.split(" ")[0]) {

          let embed = new Discord.MessageEmbed()
            .setTitle("Help +" + cmd.name)
            .addField("Description: ", cmd.description, true)
            .addField("Syntaxe: ", "`" + cmd.command + "`", true)
            .addField("Catégory: ", "👮 Modération 👮", true)
            .setColor("F8AA2A")
          if (cmd.alias) {
            embed.addField("Alias :", "`'" + cmd.alias + "`", true)
          }
          message.channel.send({ embeds: [embed] })
          bool = 1
        }
      })
      if (bool == 0) {
        message.channel.send("Commande inconnue.")

      }


    }

  }

}