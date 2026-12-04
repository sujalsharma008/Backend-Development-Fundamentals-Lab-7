const fs = require('fs')

const TARGET_WORD = 'Node'

const OVERLAP_LENGTH = TARGET_WORD.length - 1

const readableStream = fs.createReadStream('document.txt', {
    encoding: 'utf8'
})

let count = 0

let tailBuffer = ''

readableStream.on('data', chunk => {

    const combined = tailBuffer + chunk

    const matches = combined.match(/\bNode\b/g)

    if (matches) {
        count += matches.length
    }

    tailBuffer = combined.slice(-OVERLAP_LENGTH)

})

readableStream.on('end', () => {
    console.log(`Word count for 'Node': ${count}`)
})

readableStream.on('error', () => {
    console.log('Error counting words.')
})