const Discord = require('discord.js')


module.exports = {
    name: "sendmp",
    description: "Envoyer un message à un membre en MP",
    syntaxe: "+sendmp <member>",

    async execute (message, args, client){
        if(args.length == 0)return message.channel.send("Merci de spécifier le membre que vous voulez MP")
        id = args[0].replace(/</g, '')
        id = id.replace(/>/g, '')
        id = id.replace(/!/g, '')
        id = id.replace(/@/g, '')
        user = message.guild.members.cache.get(id)
        try{
            msg = args.splice(1).join(" ")
            user.send(msg)
            message.channel.send({embeds: [new Discord.MessageEmbed()
                .setTitle("Message envoyer")
                .setColor("RED")
                .setDescription("Message envoyer avec succès !\nContenu: "+msg)
                .setTimestamp()
            ]})
        }catch{return message.channel.send("Une erreur est survenue. Ce membre n'accepte pas les messages MP.")}
        message.delete()
    }

}