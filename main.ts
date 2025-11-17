// Define os pinos
let pinoServo = AnalogPin.P0
let pinoMotorDC = DigitalPin.P1
// Define a posição inicial do servo
pins.servoWritePin(pinoServo, 0)
// Loop principal que roda para sempre
basic.forever(function () {
    // --- 1. Movimento do Servo ---
    // Gira o servo para 90 graus
    pins.servoWritePin(pinoServo, 90)
    // Espera 1s para o servo chegar lá
    basic.pause(1000)
    // Retorna o servo para 0 graus (posição inicial)
    pins.servoWritePin(pinoServo, 0)
    // Espera 1s para o servo retornar
    basic.pause(1000)
    // --- 2. Acionamento do Motor DC ---
    // Espera os 2 segundos solicitados APÓS o servo voltar
    basic.pause(2000)
    // Aciona o motor DC (Liga)
    pins.digitalWritePin(pinoMotorDC, 1)
    // NOTA: Deixa o motor ligado por 5 segundos.
    // Se não fizermos isso, o loop reinicia e o motor
    // pode desligar ou ter um comportamento estranho.
    basic.pause(5000)
    // Desliga o motor DC
    pins.digitalWritePin(pinoMotorDC, 0)
    // Pausa antes de repetir o ciclo todo
    basic.pause(1000)
})
