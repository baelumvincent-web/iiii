// TIME OPTIONS
let timeOptions = [10, 20, 30]
let index = 1
let timeLeft = timeOptions[index]

// STATES
let running = false
let locked = false

music.setVolume(5000)

// START (A)
input.onButtonPressed(Button.A, function () {
    if (!running && !locked) {
        running = true
        timeLeft = timeOptions[index]
        basic.showNumber(timeLeft)
    }
})

// RESET (ONLY WAY TO STOP ALARM)
input.onButtonPressed(Button.AB, function () {
    running = false
    locked = false
    timeLeft = timeOptions[index]
    music.stopAllSounds()
    basic.clearScreen()
})

// EARLY STOP → 🚨 SIREN ALARM
input.onButtonPressed(Button.B, function () {
    if (running) {
        running = false
        locked = true

        while (locked) {
            basic.showIcon(IconNames.Skull)

            // 🔊 SIREN SOUND (up + down)
            music.playTone(800, 100)
            music.playTone(1200, 100)
            music.playTone(600, 100)
            music.playTone(1000, 100)

            basic.clearScreen()
        }
    }
})

// LOGO → CHANGE TIME
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    if (!running) {
        index = (index + 1) % timeOptions.length
        basic.showNumber(timeOptions[index])
    }
})

// MAIN LOOP
basic.forever(function () {
    if (running) {
        basic.pause(10)
        timeLeft += -1
        basic.showNumber(timeLeft)

        // 🚨 PANIC FLASH (last 5 sec)
        if (timeLeft <= 5 && timeLeft > 0) {
            basic.showIcon(IconNames.Square)
            basic.clearScreen()
        }

        if (timeLeft <= 0) {
            running = false

            // SUCCESS
            music.startMelody(music.builtInMelody(Melodies.PowerUp), MelodyOptions.Once)
            basic.showIcon(IconNames.Happy)
        }
    }
})