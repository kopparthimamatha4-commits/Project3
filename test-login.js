// Simple direct API test
const http = require('http');

function testLogin() {
    const postData = JSON.stringify({
        identifier: 'admin@ddrive.com',
        password: 'password123'
    });

    const options = {
        hostname: 'localhost',
        port: 4001,
        path: '/api/auth/login',
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Content-Length': Buffer.byteLength(postData)
        }
    };

    const req = http.request(options, (res) => {
        console.log(`Status Code: ${res.statusCode}`);
        console.log(`Headers:`, res.headers);

        let data = '';
        res.on('data', (chunk) => {
            data += chunk;
        });

        res.on('end', () => {
            console.log('\nResponse Body:');
            try {
                const parsed = JSON.parse(data);
                console.log(JSON.stringify(parsed, null, 2));
            } catch (e) {
                console.log(data);
            }
        });
    });

    req.on('error', (e) => {
        console.error(`Problem with request: ${e.message}`);
    });

    req.write(postData);
    req.end();
}

console.log('Testing Admin Login...\n');
testLogin();
