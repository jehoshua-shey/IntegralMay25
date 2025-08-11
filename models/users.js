import { Schema, model, models } from "mongoose";

const UserSchema = new Schema(
    {
        email: {
            type: String,
            unique: [true, 'Email is already taken'],
            required: [true, 'Sorry email is required'],
            trim: true,
            lowercase: true,
            index: true
        },
        username: {
            type: String,
            unique: [true, 'Username is already taken'],
            required: [true, 'Sorry, you need to provide a username'],
            lowercase: true,
            max: 32,
            trim: true
        },
        name: {
            type: String,
            trim: true,
            max: 32,
            lowercase: true
        },
        profile: {
            type: String,
            required: true,
        },
        role: {
            type: Number,
            default: 0,
        },
        roledesc: {
            type: String
        },
        opone: {
            type: Number,
            default: 0,
        },
        optwo: {
            type: Number,
            default: 0,
        },
        opthree: {
            type: Number,
            default: 0,
        },
        opfour: {
            type: Number,
            default: 0,
        },
        opfive: {
            type: String,
        },
        opsix: {
            type: String,
        },
        opseven: {
            type: String,
        },
        opeight: {
            type: String,
        },
        about: {
            type: String,
        },
        remark: {
            type: String,
        },
        photo: {
            data: Buffer,
            contentType: String,
        },
        salt: String,
        hashed_password: {
            type: String,
            required: true,
        },
        resetPasswordLink: {
            data: String,
        },
    },
    {timestamps: true},
)

const User = models.User || model('User', UserSchema);

export default User;