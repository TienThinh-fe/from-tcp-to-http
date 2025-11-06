const dgram = require('dgram')
const readline = require('readline')

// UDP server details
const HOST = 'localhost'
const PORT = 42069

// Create UDP socket
const client = dgram.createSocket('udp4')

// Create readline interface to read from stdin
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: '> ',
})

// Start prompt
rl.prompt()

// On each line entered by the user
rl.on('line', (line) => {
  // Send the line to the UDP server
  client.send(line, PORT, HOST, (err) => {
    if (err) {
      console.error('UDP send error:', err)
    }
    // Show prompt again
    rl.prompt()
  })
})

// Handle errors
client.on('error', (err) => {
  console.error('UDP client error:', err)
  client.close()
})
