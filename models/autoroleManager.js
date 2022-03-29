const Discord = require('discord.js')
const config = require('../config.json')

module.exports = {

    async onInteract(interaction) {
        user = interaction.guild.members.cache.get(interaction.user.id)
        if(interaction.customId == "Annonce"){
            if(user.roles.cache.some(role => role.id == config.autoRole.Annonce)){
                user.roles.remove(config.autoRole.Annonce)
                interaction.reply({ content: "On vous a enlever le rôle <@&"+config.autoRole.Annonce+">", ephemeral: true })
            }else{
                user.roles.add(config.autoRole.Annonce)
                interaction.reply({ content: "On vous a ajouter le rôle <@&"+config.autoRole.Annonce+">", ephemeral: true })
            }
        }
        if(interaction.customId == "Events"){
            if(user.roles.cache.some(role => role.id == config.autoRole.Events)){
                user.roles.remove(config.autoRole.Events)
                interaction.reply({ content: "On vous a enlever le rôle <@&"+config.autoRole.Events+">", ephemeral: true })
            }else{
                user.roles.add(config.autoRole.Events)
                interaction.reply({ content: "On vous a ajouter le rôle <@&"+config.autoRole.Events+">", ephemeral: true })
            }
        }
        if(interaction.customId == "Giveaway"){
            if(user.roles.cache.some(role => role.id == config.autoRole.Giveaway)){
                user.roles.remove(config.autoRole.Giveaway)
                interaction.reply({ content: "On vous a enlever le rôle <@&"+config.autoRole.Giveaway+">", ephemeral: true })
            }else{
                user.roles.add(config.autoRole.Giveaway)
                interaction.reply({ content: "On vous a ajouter le rôle <@&"+config.autoRole.Giveaway+">", ephemeral: true })
            }
        }
        if(interaction.customId == "Lives/Spoils"){
            if(user.roles.cache.some(role => role.id == config.autoRole['Lives/Spoils'])){
                user.roles.remove(config.autoRole['Lives/Spoils'])
                interaction.reply({ content: "On vous a enlever le rôle <@&"+config.autoRole['Lives/Spoils']+">", ephemeral: true })
            }else{
                user.roles.add(config.autoRole['Lives/Spoils'])
                interaction.reply({ content: "On vous a ajouter le rôle <@&"+config.autoRole['Lives/Spoils']+">", ephemeral: true })
            }
        }
        if(interaction.customId == "Partenariat"){
            if(user.roles.cache.some(role => role.id == config.autoRole.Partenariat)){
                user.roles.remove(config.autoRole.Partenariat)
                interaction.reply({ content: "On vous a enlever le rôle <@&"+config.autoRole.Partenariat+">", ephemeral: true })
            }else{
                user.roles.add(config.autoRole.Partenariat)
                interaction.reply({ content: "On vous a ajouter le rôle <@&"+config.autoRole.Partenariat+">", ephemeral: true })
            }
        }
        if(interaction.customId == "Vote"){
            if(user.roles.cache.some(role => role.id == config.autoRole.Vote)){
                user.roles.remove(config.autoRole.Vote)
                interaction.reply({ content: "On vous a enlever le rôle <@&"+config.autoRole.Vote+">", ephemeral: true })
            }else{
                user.roles.add(config.autoRole.Vote)
                interaction.reply({ content: "On vous a ajouter le rôle <@&"+config.autoRole.Vote+">", ephemeral: true })
            }
        }
    }


}