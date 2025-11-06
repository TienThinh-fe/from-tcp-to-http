const dgram = require('dgram')

// UDP server configuration
const PORT = 42069
const HOST = 'localhost'

// Create UDP socket for the server
const server = dgram.createSocket('udp4')

// Event: When the server receives a message
server.on('message', (msg, rinfo) => {
  console.log(`Received: ${msg.toString()}`)
  console.log(`From: ${rinfo.address}:${rinfo.port}`)
})

// Event: When the server starts listening
server.on('listening', () => {
  const address = server.address()
  console.log(`UDP server listening on ${address.address}:${address.port}`)
})

// Event: Handle errors
server.on('error', (err) => {
  console.error('UDP server error:', err)
  server.close()
})

// Bind the server to the specified port and host
server.bind(PORT, HOST)
