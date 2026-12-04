const fs = require('fs')

const readableStream = fs.createReadStream('research_paper.txt', {
    encoding: 'utf8',
})

readableStream.on('data', chunk => {
    console.log(chunk)
})

readableStream.on('end', () => {
    console.log('Data read successfully')
})

readableStream.on('error', () => {
    console.log('Error reading data')
})