const Discord = require ('discord.js')
const ms = require('ms');

module.exports = {
    name : "gend",
    description: "Pour mettre fin à un giveaway",
    command: "+gend <id giveaway>",

    execute(message, args, client){
        

    if(!args[0]){
        return message.channel.send("+gend <id giveaway>");
    }
    let giveaway = 
    client.giveawaysManager.giveaways.find((g) => g.prize === args.join(' ')) ||
    client.giveawaysManager.giveaways.find((g) => g.messageID === args[0]);

    if(!giveaway){
        return message.channel.send('Impossible de récupérer le message du giveaway.');
    }

    client.giveawaysManager.edit(giveaway.messageID, {
        setEndTimestamp: Date.now()
    })
    .then(() => {
        message.channel.send('Le giveaway se terminera dans '+(client.giveawaysManager.options.updateCountdownEvery/1000)+' secondes...');
    })
    .catch((e) => {
        if(e.startsWith(`Ce giveaway est déjà terminé.`)){
            message.channel.send('Ce giveaway est déjà terminé.');
        } else {
            console.error(e);
            message.channel.send('Une erreur est survenue...');
        }
    });


    }
}