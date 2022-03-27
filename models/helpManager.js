const Discord = require('discord.js')

module.exports = {
    async interaction(interaction, client){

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
}