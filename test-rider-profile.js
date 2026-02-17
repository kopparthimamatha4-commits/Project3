// Test Rider Profile API specifically
const http = require('http');

async function testRiderProfile() {
    // First, login as rider
    const loginData = JSON.stringify({
        identifier: 'rajesh.kumar@example.com',
        password: 'password123'
    });

    const loginOptions = {
        hostname: 'localhost',
        port: 4001,
        path: '/api/auth/login',
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Content-Length': Buffer.byteLength(loginData)
        }
    };

    return new Promise((resolve, reject) => {
        const loginReq = http.request(loginOptions, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                const loginResponse = JSON.parse(data);
                console.log('Login Response:');
                console.log(JSON.stringify(loginResponse, null, 2));

                if (loginResponse.token) {
                    // Now test profile endpoint
                    const profileOptions = {
                        hostname: 'localhost',
                        port: 4001,
                        path: '/api/rider/profile',
                        method: 'GET',
                        headers: {
                            'Authorization': `Bearer ${loginResponse.token}`
                        }
                    };

                    const profileReq = http.request(profileOptions, (profileRes) => {
                        let profileData = '';
                        profileRes.on('data', chunk => profileData += chunk);
                        profileRes.on('end', () => {
                            console.log('\nProfile Response:');
                            console.log(`Status: ${profileRes.statusCode}`);
                            try {
                                const parsed = JSON.parse(profileData);
                                console.log(JSON.stringify(parsed, null, 2));
                            } catch (e) {
                                console.log(profileData);
                            }
                            resolve();
                        });
                    });

                    profileReq.on('error', (e) => {
                        console.error(`Profile request error: ${e.message}`);
                        reject(e);
                    });

                    profileReq.end();
                }
            });
        });

        loginReq.on('error', reject);
        loginReq.write(loginData);
        loginReq.end();
    });
}

console.log('Testing Rider Profile API...\n');
testRiderProfile().catch(console.error);
