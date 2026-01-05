import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        index: true
    },
    passwordHash: {
        type: String,
        required: true
    },
    name: {
        type: String,
        trim: true,
        default: ''
    }
}, {
    timestamps: true
});

userSchema.index({ email: 1 });

export default mongoose.model('User', userSchema);

