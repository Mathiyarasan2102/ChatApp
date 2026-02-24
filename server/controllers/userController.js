import cloudinary from "../lib/cloudinary.js";
import { generateToken } from "../lib/utils.js";
import User from "../models/user.js";
import bcrypt from 'bcryptjs';
import nodemailer from 'nodemailer';





// Signup a new user
export const signup = async (req, res) => {
    const { fullName, email, password, bio } = req.body;
    try {
        if (!fullName || !email || !password || !bio) {
            return res.json({ success: false, message: "Missing Details" })
        }
        const user = await User.findOne({ email });
        if (user) {
            return res.json({ success: false, message: "Account already exists.Try logging in instead" })
        }
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = await User.create({
            fullName, email, password: hashedPassword, bio
        });

        const token = generateToken(newUser._id)

        res.json({ success: true, userData: newUser, token, message: "Account created successfully" })
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })
    }
}

// Controller to login a user
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const userData = await User.findOne({ email })

        const isPasswordCorrect = await bcrypt.compare(password, userData.password);

        if (!isPasswordCorrect) {
            return res.json({ success: false, message: "Invalid credentials" });

        }

        const token = generateToken(userData._id)

        res.json({ success: true, userData, token, message: "Login successfull" })
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })


    }

}

// Guest Login
export const guestLogin = async (req, res) => {
    try {
        const randomId = Math.random().toString(36).substring(2, 8);
        const fullName = `Guest_${randomId}`;
        const email = `guest_${randomId}@demo.com`;
        const randomPassword = Math.random().toString(36).slice(-8); // Random string
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(randomPassword, salt);

        const newUser = await User.create({
            fullName,
            email,
            password: hashedPassword,
            bio: "I am a Recruiter / Guest exploring the app!"
        });

        const token = generateToken(newUser._id);

        res.json({ success: true, userData: newUser, token, message: "Logged in as Guest" });
    } catch (error) {
        console.log("Guest Login Error:", error.message);
        res.json({ success: false, message: "Guest Login Failed: " + error.message });
    }
}

// Controller to check if user is authenticated

export const checkAuth = (req, res) => {
    res.json({ success: true, user: req.user });
}

// Controller to update user profile datails

export const updateProfile = async (req, res) => {
    try {
        const { profilePic, bio, fullName } = req.body;

        const userId = req.user._id;
        let updatedUser;
        if (!profilePic) {
            updatedUser = await User.findByIdAndUpdate(userId, { bio, fullName }, { new: true });

        } else {
            const upload = await cloudinary.uploader.upload(profilePic);

            updatedUser = await User.findByIdAndUpdate(userId, { profilePic: upload.secure_url, bio, fullName }, { new: true });
        }
        res.json({ success: true, user: updatedUser })
    } catch (error) {
        console.log(error.message, "Can't Update");
        res.json({ success: false, message: error.message })
    }

}


// Route for visitor notification
export const notifyVisit = async (req, res) => {
    try {
        if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
            return res.json({ success: false, message: 'Email config not found, skipping notification.' });
        }

        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER,
            subject: '🚀 New Visitor Alert - ChatApp!',
            text: 'Good news! Someone has just opened your ChatApp website.'
        };

        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                console.log('Error sending email:', error);
            } else {
                console.log('Visit Notification Sent: ' + info.response);
            }
        });

        // We respond immediately so we don't slow down the user's initial load time
        res.json({ success: true, message: 'Notification attempt logged' });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: 'Notification failed' });
    }
}