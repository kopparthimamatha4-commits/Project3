const bcrypt = require('bcryptjs');

async function test() {
    const hash = '$2b$10$.NPmXn65WLZImUdtYDmb/e8n8mg51q77lM2xQlt6nq7yZ8KYkBuja';
    const passwords = ['vivek', 'password', '123456', 'admin', 'kancharla'];
    for (const p of passwords) {
        const match = await bcrypt.compare(p, hash);
        console.log(`Password: ${p}, Match: ${match}`);
    }
}

test();
