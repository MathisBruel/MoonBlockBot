const Discord = require('discord.js')
const axios = require("axios")
const Banner = require('discord.js-banner')
const config = require('../../config.json')
const banner = new Banner(config.token);

module.exports = {
    name: "banner",
    description: "Récuperer l'avatar d'un membre",
    syntaxe: "+avatar [<member>/serv]",

    async execute(message, args, client) {
        if (args.length == 0) {
            const userBanner = await banner.get(message.author.id, 2048)
            if (userBanner.banner == null) {

                message.channel.send({
                    embeds: [new Discord.MessageEmbed()
                        .setTitle(`Vous n'avez pas de bannière`)
                        .setTimestamp()
                    ]
                })
                return
            }
            message.channel.send({
                embeds: [new Discord.MessageEmbed()
                    .setTitle(`Votre bannière`)
                    .setTimestamp()
                    .setImage(userBanner.banner)
                ]
            })
        } else {
            if (args[0] == "serv") {
                const userBanner = await banner.get(message.guild.id, 2048)
                message.channel.send({
                    embeds: [new Discord.MessageEmbed()
                        .setTitle(`Bannière du serveur`)
                        .setTimestamp()
                        .setImage(userBanner.banner)
                    ]
                })
                return
            }
            id = args[0].replace(/</g, '')
            id = id.replace(/>/g, '')
            id = id.replace(/!/g, '')
            id = id.replace(/@/g, '')

            message.guild.members.fetch()
            user = message.guild.members.cache.get(id)
            console.log(user)
            if (!user) return message.channel.send("Une erreur est survenue ! Ce membre n'est pas valide.")
            const userBanner = await banner.get(user.user.id, 2048)
            if (userBanner.banner == null) {

                message.channel.send({
                    embeds: [new Discord.MessageEmbed()
                        .setTitle(`${user.user.username} n'as pas de bannière`)
                        .setTimestamp()
                    ]
                })
                return
            }
            message.channel.send({
                embeds: [new Discord.MessageEmbed()
                    .setTitle(`bannière de ${user.user.username}`)
                    .setTimestamp()
                    .setImage(userBanner.banner)
                ]
            })


        }
    }

}


async function getUserBannerUrl(client, userId, { dynamicFormat = true, defaultFormat = "webp", size = 512 } = {}) {

    // Supported image sizes, inspired by 'https://discord.js.org/#/docs/main/stable/typedef/ImageURLOptions'.
    if (![16, 32, 64, 128, 256, 512, 1024, 2048, 4096].includes(size)) {
        throw new Error(`The size '${size}' is not supported!`);
    }

    // We don't support gif as a default format,
    // because requesting .gif format when the original image is not a gif,
    // would result in an error 415 Unsupported Media Type.
    // If you want gif support, enable dynamicFormat, .gif will be used when is it available.
    if (!["webp", "png", "jpg", "jpeg"].includes(defaultFormat)) {
        throw new Error(`The format '${defaultFormat}' is not supported as a default format!`);
    }

    // We use raw API request to get the User object from Discord API,
    // since the discord.js v12's one doens't support .banner property.
    const user = await client.api.users(userId).get();
    if (!user.banner) return null;

    const query = `?size=${size}`;
    const baseUrl = `https://cdn.discordapp.com/banners/${userId}/${user.banner}`;

    // If dynamic format is enabled we perform a HTTP HEAD request,
    // so we can use the content-type header to determine,
    // if the image is a gif or not.
    if (dynamicFormat) {
        const { headers } = await axios.head(baseUrl);
        if (headers && headers.hasOwnProperty("content-type")) {
            return baseUrl + (headers["content-type"] == "image/gif" ? ".gif" : `.${defaultFormat}`) + query;
        }
    }

    return baseUrl + `.${defaultFormat}` + query;

}


