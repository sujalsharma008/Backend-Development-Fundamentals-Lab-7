const fs = require('fs')

const {Transform} = require('stream')

const readableStream = fs.createReadStream('research_paper.txt', {
    encoding: 'utf8',
})

const writableStream = fs.createWriteStream('uppercase_output.txt', {
    encoding: 'utf8',
})

const upperCaseTransform = new Transform({
    transform(chunk, encoding, callback) {
        callback(null, chunk.toString().toUpperCase())
    },
})

let hasError = false

function handleError() {
    if (!hasError) {
        hasError = true
        console.log('Error transforming and writing data')
    }
}

readableStream.on('error', handleError)

upperCaseTransform.on('error', handleError)

writableStream.on('error', handleError)

writableStream.on('finish', () => {
    if (!hasError) {
        console.log('Data transformed and written successfully')
    }
})

readableStream.pipe(upperCaseTransform).pipe(writableStream)