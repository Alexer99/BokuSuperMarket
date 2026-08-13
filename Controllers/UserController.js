const User = require('../Models/Users');
const bcrypt = require('bcryptjs');

// Create a user
exports.createUser = async (req, res) => {
    try {
// Request body
const { name, email, password, gender, phone, role } = req.body;

        // Check if all required fields are provided
        if (!name || !email || !password || !gender || !phone || !role) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        // Email check
        const existingUser = await User.findOne({ email: email });
if (existingUser) {
    return res.status(400).json({ message: 'Email already exists' });
}

// Phone number check
const existingPhone = await User.findOne({ phone: phone });
if (existingPhone) {
    return res.status(400).json({ message: 'Phone number already exists' });
}

// Encrypt password
const salt = await bcrypt.genSalt(5);
const hashedPassword = await bcrypt.hash(password, salt);


// Create new user
const user = new User({
    name: name,
    email: email,
    password: hashedPassword,
    gender: gender,
    phone: phone,
    role: role || 'user', // Default role is 'user' if not provided
});

await user.save();
res.status(201).json({ message: 'User created successfully', user });
    } catch (error) {
        res.status(500).json({ message: 'Error creating user', error: error.message });
    }
    
};


// Login user
exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check if all required fields are provided
        if (!email || !password) {
            return res.status(400).json({ message: 'Please provide all required fields' });
        }

        // Check if user exists
        const user = await User.findOne({ email: email });
        if (!user) {
            return res.status(400).json({ message: 'Incorrect email or password' });

        }

        // Chceck if password is correct
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(400).json({ message: 'Incorrect password' });
        }

       
        // Generate a token (you can use JWT or any other method)
        // Const token = generateToken(user); // Implement your token generation logic here

        const jwt = require('jsonwebtoken');
        const token = jwt.sign({ id: user._id, email: user.email, name: user.name, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1h' }); // Replace 'your_secret_key' with your actual secret key

        res.status(200).json({ message: 'Login successful', token });
    } catch (error) {
        res.status(500).json({ message: 'Error logging in', error: error.message });
    }
};
