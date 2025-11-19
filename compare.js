const bcrypt = require('bcrypt');

// Function to compare a password with a hash
async function comparePassword() {
  const inputPassword = 'mySecurePassword'; // MUST match bcrypt_lab.js
  const hashedPassword = '$2b$10$Sof0XV/P/UirAvZOMvXaieoNyhRJoLiXeirRRszzuDm8w.3RRJu5S'; // Replace this with real hash

  try {
    const isMatch = await bcrypt.compare(inputPassword, hashedPassword);

    if (isMatch) {
      console.log('Password is correct.');
    } else {
      console.log('Password is incorrect.');
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

comparePassword();
