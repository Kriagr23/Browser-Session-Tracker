const mongoose = require('mongoose');

const SessionSchema = new mongoose.Schema({
    sessionID : {type :String , required : true , unique : true},
    ipAddress : {type :String , required : true},
    userAgent : {type :String , required : true},
    status : {type :String , enum : ['active' , 'inactive'] , default : 'active'},
    createdAt : {type :Date , default : Date.now},
    disconnectedAt : {type :Date , default : null}

})

module.exports = mongoose.model('Session' , SessionSchema);