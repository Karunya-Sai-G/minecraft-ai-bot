const mineflayer = require('mineflayer')

const bot = mineflayer.createBot({
  host: 'KSG_10009-mhQz.aternos.me',
  port: 25565,
  username: 'AI_Bot'
})

bot.on('spawn', () => {
  console.log("Bot has spawned into the world!")
})

bot.on('chat', (username, message) => {
  if (username === bot.username) return

  if (message.toLowerCase() === "hello bot") {
    bot.chat("Hello " + username + "!")
  }

  if (message.toLowerCase() === "jump") {
    bot.setControlState('jump', true)
    setTimeout(() => bot.setControlState('jump', false), 500)
  }
})
