const Discord = require ('discord.js')
const ms = require('ms');

module.exports = {
    name : "giveaway",
    description: "Pour crée un tirage au sort.",
    command: "+giveaway <time> <channel> <nombre de winer> <gift>",

    execute(message, args, client){
        if(args == "" || args.length < 4 ){
            message.channel.send("+giveaway <time> <channel> <nombre de winer> <gift>")
            return true;
        }

        let time = args[0]

        let chan = args[1]
        chan = chan.replace(/>/g, '')
        chan = chan.replace(/</g, '')
        chan = chan.replace(/#/g, '')
        chan = client.channels.cache.get(chan)
        if(!chan){
            message.channel.send("Le channel est introuvable.")
            return true
        }
        let winners = args[2]
        let gift = args.splice(3).join(' ');
    client.giveawaysManager.start(chan, {
        time: ms(time),
        prize: gift,
        winnerCount: parseInt(winners),
        hostedBy: message.author.name,
        messages: {
            giveaway: "🎉🎉 **GIVEAWAY** 🎉🎉",
            giveawayEnded: "🎉🎉 **GIVEAWAY FINI** 🎉🎉",
            timeRemaining: "Temps réstant: **{duration}**!",
            inviteToParticipate: "réagissez avec 🎉 pour participé!",
            winMessage: "Toutes nos félicitations, {winners}! Vous avez gagnez **{prize}**!",
            embedFooter: "Giveaways",
            noWinner: "Giveaway annuler. Aucun particpant...",
            winners: "winner(s)",
            endedAt: "C'est terminé le",
            units: {
                seconds: "seconds",
                minutes: "minutes",
                hours: "hours",
                days: "days",
                pluralS: false 
            }
        }
    });
    message.channel.send("Giveaway start ...")


    }
}