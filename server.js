const net = require('net')
const fs = require('fs')
const readline = require('readline')

const PORT = 8080

const server = net.createServer((socket) => {
  console.log('Client connected')

  // read the file and send each line to the client
  const fileStream = fs.createReadStream('messages.txt')
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity,
  })

  rl.on('line', (line) => {
    socket.write(line + '\n')
  })

  rl.on('close', () => {
    socket.end()
    console.log('Finished sending file')
  })

  socket.on('error', (err) => {
    console.error('Socket error:', err)
  })
})

server.listen(PORT, () => {
  console.log(`TCP server listening on port ${PORT}`)
})

server.on('error', (err) => {
  console.error('Server error:', err)
})
