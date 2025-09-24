import EventEmitter from "node:events"

const emitter = new EventEmitter();
emitter.on("message", (name, message) => {
    console.log(`${name}: ${message}`)
})

function sendMessage (name, message, emitter) {
    emitter.emit("message", name, message)
}
sendMessage("Anastasiia", "Hello everyone!", emitter);
sendMessage("Max", "How are you doing?", emitter);
sendMessage("Phil", "Hey buddy)))", emitter);