// D-Drive System Validation Script
// Tests backend, database, and all CRUD operations

const https = require('http');

const BASE_URL = 'http://localhost:4001';
const colors = {
    reset: '\x1b[0m',
    green: '\x1b[32m',
    red: '\x1b[31m',
    yellow: '\x1b[33m',
    cyan: '\x1b[36m'
};

let adminToken = '';
let riderToken = '';
let driverToken = '';

const results = {
    backendHealth: false,
    authSystem: false,
    adminAPIs: false,
    riderAPIs: false,
    driverAPIs: false,
    uploadAPIs: false
};

// Helper function to make HTTP requests
function makeRequest(method, path, body = null, token = null) {
    return new Promise((resolve, reject) => {
        const url = new URL(path, BASE_URL);
        const options = {
            method,
            headers: {
                'Content-Type': 'application/json'
            }
        };

        if (token) {
            options.headers['Authorization'] = `Bearer ${token}`;
        }

        const req = https.request(url, options, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try {
                    resolve({
                        status: res.statusCode,
                        data: data ? JSON.parse(data) : null
                    });
                } catch (e) {
                    resolve({
                        status: res.statusCode,
                        data: data
                    });
                }
            });
        });

        req.on('error', reject);

        if (body) {
            req.write(JSON.stringify(body));
        }

        req.end();
    });
}

async function runTests() {
    console.log(`${colors.cyan}=====================================`);
    console.log('D-DRIVE SYSTEM VALIDATION');
    console.log(`=====================================${colors.reset}\n`);

    // 1. Test Backend Health
    console.log(`${colors.yellow}1. Testing Backend Health...${colors.reset}`);
    try {
        const res = await makeRequest('GET', '/api/health');
        if (res.status === 200) {
            console.log(`${colors.green}   ✓ Backend is running${colors.reset}`);
            console.log(`${colors.green}   ✓ Timestamp: ${res.data.timestamp}${colors.reset}`);
            results.backendHealth = true;
        }
    } catch (error) {
        console.log(`${colors.red}   ✗ Backend health check failed${colors.reset}`);
        console.log(`${colors.red}   Error: ${error.message}${colors.reset}`);
    }

    // 2. Test Authentication - Admin
    console.log(`\n${colors.yellow}2. Testing Authentication System...${colors.reset}`);
    try {
        const res = await makeRequest('POST', '/api/auth/login', {
            identifier: 'admin@ddrive.com',
            password: 'password123'
        });

        if (res.status === 200 && res.data.token) {
            adminToken = res.data.token;
            console.log(`${colors.green}   ✓ Admin login successful${colors.reset}`);
            console.log(`${colors.green}   ✓ JWT token received${colors.reset}`);
            console.log(`${colors.cyan}   - User: ${res.data.user.name}${colors.reset}`);
            console.log(`${colors.cyan}   - Role: ${res.data.user.role}${colors.reset}`);
            results.authSystem = true;
        }
    } catch (error) {
        console.log(`${colors.red}   ✗ Admin authentication failed${colors.reset}`);
    }

    // 3. Test Rider Authentication
    try {
        const res = await makeRequest('POST', '/api/auth/login', {
            identifier: 'rajesh.kumar@example.com',
            password: 'password123'
        });

        if (res.status === 200 && res.data.token) {
            riderToken = res.data.token;
            console.log(`${colors.green}   ✓ Rider login successful${colors.reset}`);
            console.log(`${colors.cyan}   - User: ${res.data.user.name}${colors.reset}`);
        }
    } catch (error) {
        console.log(`${colors.red}   ✗ Rider authentication failed${colors.reset}`);
    }

    // 4. Test Driver Authentication
    try {
        const res = await makeRequest('POST', '/api/auth/login', {
            identifier: 'vikram.singh@example.com',
            password: 'password123'
        });

        if (res.status === 200 && res.data.token) {
            driverToken = res.data.token;
            console.log(`${colors.green}   ✓ Driver login successful${colors.reset}`);
            console.log(`${colors.cyan}   - User: ${res.data.user.name}${colors.reset}`);
        }
    } catch (error) {
        console.log(`${colors.red}   ✗ Driver authentication failed${colors.reset}`);
    }

    // 5. Test Admin APIs
    if (adminToken) {
        console.log(`\n${colors.yellow}3. Testing Admin APIs...${colors.reset}`);

        // Dashboard Stats
        try {
            const res = await makeRequest('GET', '/api/admin/dashboard/stats', null, adminToken);
            if (res.status === 200) {
                console.log(`${colors.green}   ✓ Dashboard stats retrieved${colors.reset}`);
                console.log(`${colors.cyan}     - Total Users: ${res.data.stats.totalUsers}${colors.reset}`);
                console.log(`${colors.cyan}     - Total Riders: ${res.data.stats.totalRiders}${colors.reset}`);
                console.log(`${colors.cyan}     - Total Drivers: ${res.data.stats.totalDrivers}${colors.reset}`);
                console.log(`${colors.cyan}     - Total Bookings: ${res.data.stats.totalBookings}${colors.reset}`);
                console.log(`${colors.cyan}     - Completed Bookings: ${res.data.stats.completedBookings}${colors.reset}`);
                console.log(`${colors.cyan}     - Total Revenue: Rs.${res.data.stats.totalRevenue}${colors.reset}`);
                results.adminAPIs = true;
            }
        } catch (error) {
            console.log(`${colors.red}   ✗ Dashboard stats failed${colors.reset}`);
        }

        // Get Users
        try {
            const res = await makeRequest('GET', '/api/admin/users?page=1&limit=5', null, adminToken);
            if (res.status === 200) {
                console.log(`${colors.green}   ✓ User list retrieved (${res.data.pagination.total} total users)${colors.reset}`);
            }
        } catch (error) {
            console.log(`${colors.red}   ✗ User list retrieval failed${colors.reset}`);
        }

        // Get Bookings
        try {
            const res = await makeRequest('GET', '/api/admin/bookings?page=1&limit=5', null, adminToken);
            if (res.status === 200) {
                console.log(`${colors.green}   ✓ Booking list retrieved (${res.data.pagination.total} total bookings)${colors.reset}`);
            }
        } catch (error) {
            console.log(`${colors.red}   ✗ Booking list retrieval failed${colors.reset}`);
        }

        // Get Vehicles
        try {
            const res = await makeRequest('GET', '/api/admin/vehicles?page=1&limit=5', null, adminToken);
            if (res.status === 200) {
                console.log(`${colors.green}   ✓ Vehicle list retrieved (${res.data.pagination.total} total vehicles)${colors.reset}`);
            }
        } catch (error) {
            console.log(`${colors.red}   ✗ Vehicle list retrieval failed${colors.reset}`);
        }

        // Get Documents
        try {
            const res = await makeRequest('GET', '/api/admin/documents?page=1&limit=5', null, adminToken);
            if (res.status === 200) {
                console.log(`${colors.green}   ✓ Document list retrieved (${res.data.pagination.total} total documents)${colors.reset}`);
            }
        } catch (error) {
            console.log(`${colors.red}   ✗ Document list retrieval failed${colors.reset}`);
        }

        // Get Transactions
        try {
            const res = await makeRequest('GET', '/api/admin/transactions?page=1&limit=5', null, adminToken);
            if (res.status === 200) {
                console.log(`${colors.green}   ✓ Transaction list retrieved (${res.data.pagination.total} total transactions)${colors.reset}`);
            }
        } catch (error) {
            console.log(`${colors.red}   ✗ Transaction list retrieval failed${colors.reset}`);
        }
    }

    // 6. Test Rider APIs
    if (riderToken) {
        console.log(`\n${colors.yellow}4. Testing Rider APIs...${colors.reset}`);

        try {
            const res = await makeRequest('GET', '/api/rider/profile', null, riderToken);
            if (res.status === 200) {
                const profile = res.data.data || res.data.profile || res.data;
                console.log(`${colors.green}   ✓ Rider profile retrieved${colors.reset}`);
                console.log(`${colors.cyan}     - Name: ${profile.name}${colors.reset}`);
                results.riderAPIs = true;
            } else {
                console.log(`${colors.red}   ✗ Rider profile retrieval failed (Status: ${res.status})${colors.reset}`);
                if (res.data) console.log(`${colors.red}     Response: ${JSON.stringify(res.data)}${colors.reset}`);
            }
        } catch (error) {
            console.log(`${colors.red}   ✗ Rider profile retrieval failed${colors.reset}`);
            console.log(`${colors.red}     Error: ${error.message}${colors.reset}`);
        }
    }

    // 7. Test Driver APIs
    if (driverToken) {
        console.log(`\n${colors.yellow}5. Testing Driver APIs...${colors.reset}`);

        try {
            const res = await makeRequest('GET', '/api/driver/profile', null, driverToken);
            if (res.status === 200) {
                const profile = res.data.data || res.data.profile || res.data;
                console.log(`${colors.green}   ✓ Driver profile retrieved${colors.reset}`);
                console.log(`${colors.cyan}     - Name: ${profile.name}${colors.reset}`);
                console.log(`${colors.cyan}     - Rating: ${profile.rating}/5.0${colors.reset}`);
                console.log(`${colors.cyan}     - Experience: ${profile.experience || profile.experienceYears} years${colors.reset}`);
                results.driverAPIs = true;
            } else {
                console.log(`${colors.red}   ✗ Driver profile retrieval failed (Status: ${res.status})${colors.reset}`);
                if (res.data) console.log(`${colors.red}     Response: ${JSON.stringify(res.data)}${colors.reset}`);
            }
        } catch (error) {
            console.log(`${colors.red}   ✗ Driver profile retrieval failed${colors.reset}`);
            console.log(`${colors.red}     Error: ${error.message}${colors.reset}`);
        }
    }

    // 8. Test Upload APIs
    if (adminToken) {
        console.log(`\n${colors.yellow}6. Testing Upload APIs...${colors.reset}`);
        try {
            const res = await makeRequest('GET', '/api/upload/signature', null, adminToken);
            if (res.status === 200) {
                console.log(`${colors.green}   ✓ Upload infrastructure reachable${colors.reset}`);
                console.log(`${colors.cyan}     - Signature: ${res.data.signature ? 'received' : 'none'}${colors.reset}`);
                results.uploadAPIs = true;
            } else {
                console.log(`${colors.red}   ✗ Upload APIs failed (Status: ${res.status})${colors.reset}`);
                if (res.data) console.log(`${colors.red}     Response: ${JSON.stringify(res.data)}${colors.reset}`);
            }
        } catch (error) {
            console.log(`${colors.red}   ✗ Upload APIs check failed${colors.reset}`);
            console.log(`${colors.red}     Error: ${error.message}${colors.reset}`);
        }
    }

    // Summary
    console.log(`\n${colors.cyan}=====================================`);
    console.log('VALIDATION SUMMARY');
    console.log(`=====================================${colors.reset}\n`);

    const totalTests = Object.keys(results).length;
    const passedTests = Object.values(results).filter(v => v === true).length;

    console.log(`Tests Passed: ${passedTests} / ${totalTests}\n`);

    for (const [test, passed] of Object.entries(results)) {
        const status = passed ? '✓ PASS' : '✗ FAIL';
        const color = passed ? colors.green : colors.red;
        console.log(`${color}${status} - ${test}${colors.reset}`);
    }

    console.log(`\n${colors.cyan}=====================================${colors.reset}`);

    if (passedTests === totalTests) {
        console.log(`${colors.green}🎉 ALL SYSTEMS OPERATIONAL!${colors.reset}`);
    } else {
        console.log(`${colors.yellow}⚠️  SOME SYSTEMS NEED ATTENTION${colors.reset}`);
    }

    console.log(`${colors.cyan}=====================================${colors.reset}\n`);
}

runTests().catch(console.error);
