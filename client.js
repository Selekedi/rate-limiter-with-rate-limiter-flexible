async function sendMessages(){
    try {
        const res = await fetch("http://localhost:3000/api/test")
        const text = await res.text()
        console.log(text)
    } catch (error) {
        console.error(error)
    }
}

async function sendMultipleMessages(count = 10, delay = 100){
    for(let i = 0; i < count; i++){
        await sendMessages()
        await new Promise(resolve => setTimeout(resolve,delay))
    }
}

sendMultipleMessages(120)