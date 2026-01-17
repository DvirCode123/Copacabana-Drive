const { createConnection } = require('net');

function connectToServer(host, port, command) {
  return new Promise((resolve, reject) => {
    let message = '';
    let expectedLength = null;
    let endNumber = false;

    const client = createConnection({ host, port }, () => {
      const len = Buffer.byteLength(command, 'utf8').toString();
      client.write(len + '\n' + command);
    });

    client.on('data', (chunk) => {
      message += chunk.toString();

      if (!endNumber) {
        const enterInContent = message.indexOf('\n');
        if (enterInContent !== -1) {
            const lengthStr = message.substring(0, enterInContent);
            expectedLength = parseInt(lengthStr, 10);
            endNumber = true;
            message = message.substring(enterInContent + 1);
        }
      }

      if (endNumber) {
        if (Buffer.byteLength(message) >= expectedLength) {
            const data = message.substring(0, expectedLength);
            client.destroy(); 
            resolve(data);
        }
      }
    });

    client.on('end', () => {
    });
  });
}

module.exports = { connectToServer };