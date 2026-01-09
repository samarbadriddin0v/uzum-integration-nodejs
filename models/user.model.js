const { Schema, model } = require('mongoose');

const userSchema = new Schema({
    fullName: {
        type: String,
        required: [true, 'Ism va familiya kiritilishi shart'],
        trim: true,
        minlength: [3, 'Ism kamida 3 ta harf bo‘lishi kerak'],
        maxlength: [100, 'Ism juda uzun']
    }
}, { timestamps: true });

module.exports = model('User', userSchema);