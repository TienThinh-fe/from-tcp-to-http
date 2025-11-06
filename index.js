// Import required Node.js modules
const net = require('net') // For TCP networking
const fs = require('fs') // For file system operations
const readline = require('readline') // For line-by-line reading

// Function to read a file in fixed-size chunks
function readFileInChunks(filePath, chunkSize) {
  // Open file for reading
  const fd = fs.openSync(filePath, 'r')

  // Create a buffer to hold each chunk of data
  const buffer = Buffer.alloc(chunkSize)

  let position = 0 // Track current position in file

  try {
    while (true) {
      // Read a chunk of bytes from the file at the current position
      const bytesRead = fs.readSync(fd, buffer, 0, chunkSize, position)

      if (bytesRead === 0) {
        // No more bytes to read - reached end of file
        console.log('End of file reached')
        break
      }

      // Convert the chunk from buffer to UTF-8 string and print it
      const text = buffer.slice(0, bytesRead).toString('utf-8')
      console.log(`Read ${bytesRead} bytes:`, text)

      // Move to the next chunk position
      position += bytesRead
    }
  } finally {
    // Always close the file, even if an error occurs
    fs.closeSync(fd)
  }
}

// Async function to read a file line by line
async function readFilePerLine(filePath) {
  // Create a readable stream from the file
  const fileStream = fs.createReadStream(filePath)

  // Create readline interface to process the stream line by line
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity, // Recognize both \r\n and \n as line breaks
  })

  // Iterate through each line asynchronously
  for await (const line of rl) {
    console.log(`Line read: ${line}`)
  }
}

const filePath = 'messages.txt'

// Example: Read file in 8-byte chunks
// const chunkSize = 8
// readFileInChunks(filePath, chunkSize)

// Example: Read file line by line from disk
// readFilePerLine(filePath).catch((err) => {
//   console.error('Error reading file per line:', err)
// })

// Function to connect to a TCP server and read data line by line
function readFromTCPConnection(host, port) {
  // Create TCP client connection to the server
  const client = net.createConnection({ host, port }, () => {
    console.log('Connected to server!')
  })

  // Create readline interface to read data from TCP connection line by line
  const rl = readline.createInterface({
    input: client,
    crlfDelay: Infinity, // Handle different line ending formats
  })

  // Event: When a complete line is received from the server
  rl.on('line', (line) => {
    console.log(`Received line: ${line}`)
  })

  // Event: When the server closes the connection
  client.on('end', () => {
    console.log('Disconnected from server')
  })

  // Event: When a connection error occurs
  client.on('error', (err) => {
    console.error('Connection error:', err)
  })
}

// Server connection details
const host = 'localhost'
const port = 8080

// Start the TCP client to read data from the server
readFromTCPConnection(host, port)
