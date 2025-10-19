const mineflayer = require('mineflayer')

let bot

function createBot() {
  bot = mineflayer.createBot({
    host: 'THE-_-GHOST.aternos.me', // IP السيرفر
    port: 42741,                     // البورت الفعلي
    username: 'bot'                  // اسم البوت
  })

  bot.on('login', () => {
    console.log(`✅ دخل البوت باسم ${bot.username}`)
    
    // ارسال امر التسجيل بعد ثانيتين من الدخول
    setTimeout(() => {
      bot.chat('/login hasan11')
      console.log('📝 أمر التسجيل تم إرساله')
    }, 2000)
  })

  bot.on('chat', (username, message) => {
    if (username === bot.username) return
    console.log(`${username}: ${message}`)
  })

  // لمنع الطرد AFK
  function antiAFK() {
    bot.setControlState('forward', true)
    setTimeout(() => bot.setControlState('forward', false), 2000)
  }
  setInterval(antiAFK, 60000)

  // إعادة الاتصال عند الطرد أو الخروج
  bot.on('end', () => {
    console.log('⚠️ تم قطع الاتصال.. سيتم إعادة الاتصال خلال 5 ثواني')
    setTimeout(createBot, 5000)
  })

  bot.on('kicked', (reason) => console.log(`❌ تم طرد البوت: ${reason}`))
  bot.on('error', (err) => console.log(`🚨 خطأ: ${err}`))
}

createBot()
