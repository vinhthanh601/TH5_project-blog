const mongoose = require('mongoose');

exports.connect = () => {
    mongoose.connect('mongodb://127.0.0.1:27017/blogDB')
        .then(() => console.log('Connected MongoDB'))
        .catch(err => console.log(err));
};
