
const bcrypt = require('bcryptjs');
const fs = require('fs');
const path = require('path');

const email = 'admin@ddrive.com';
const password = 'admin123';

async function testLogin() {
    const dataPath = path.join(__dirname, 'data', 'users.json');
    const users = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
    const user = users.find(u => u.email === email);

    if (!user) {
        console.log('User not found');
        return;
    }

    const storedHash = user.password || user.passwordHash || '';
    console.log(`Hash in DB: ${storedHash}`);

    const isMatch = await bcrypt.compare(password, storedHash);
    console.log(`Password Match: ${isMatch}`);
}

testLogin();
