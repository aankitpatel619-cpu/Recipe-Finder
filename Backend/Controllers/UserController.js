const bcrypt = require('bcryptjs');
const User = require('../Models/User.js');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: "30d",
    });
}

const registerUser = async (req, res) => {
    try{
        // 1.Destructure the name, email, and password from the request body.
        const { name, email, password } = req.body;
        // 2. Check if any of the required fields are missing. 
        if (!name || !email || !password) {
            res.status(400);
            throw new Error("Please add all fields");
        }
        // 3. Check if a user with the provided email already exists in the database. 
        const userExists = await User.findOne({email});
        if(userExists) {
            res.status(400);
            throw new Error('user already exists');
        }
        // 4. If the user does not exist, create a new user
        const user = await User.create({
            name,
            email,
            password,
        });
        // 5.if the user was created successfully, send a response.
        if(user){
            res.status(201).json({
            _id: user.id,
            name: user.name,
            email: user.email,
            token: generateToken(user._id),
        });
    }else{
        res.status(400);
        throw new Error('Invalid user data');
    }
    }catch (error) {
        res.status(res.statusCode || 500).json({Message:error.message});
    }
};

const loginUser = async (req, res) => {
    try{
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (user && (await bcrypt.compare(password, user.password))) {
            res.status(200).json({
                _id: user.id,
                name: user.name,
                email: user.email,
                token: generateToken(user._id),
            });
        }else{
            res.status(401);
            throw new Error('Invalid credentials');
        }
    }catch (error) {
        res.status(res.statusCode || 500).json({message:error.message});
    }
}

module.exports = {registerUser, loginUser};