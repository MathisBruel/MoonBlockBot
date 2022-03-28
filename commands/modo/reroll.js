const Discord = require ('discord.js')

module.exports = {
    name : "reroll",
    description: "Pour reroll un giveaway",
    command: "+reroll <id giveaway>",

    execute(message, args, client){

    if(!args[0]){
        return message.channel.send("+reroll <id giveaway>");
    }

    let giveaway = 
    client.giveawaysManager.giveaways.find((g) => g.prize === args.join(' ')) ||
    client.giveawaysManager.giveaways.find((g) => g.messageID === args[0]);

    if(!giveaway){
        return message.channel.send('Impossible de récupérer le message du giveaway.');
    }

    // Reroll the giveaway
    client.giveawaysManager.reroll(giveaway.messageID)
    .then(() => {
        // Success message
        message.channel.send('Giveaway rerolled!');
    })
    .catch((e) => {
        if(e.startsWith(`Ce giveaway n'est pas encors términer.`)){
            message.channel.send("Ce giveaway n'est pas encors términer.");
        } else {
            console.error(e);
            message.channel.send('Une erreur est survenue...');
        }
    });


    }
}