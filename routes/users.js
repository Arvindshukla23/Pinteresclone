const mongoose = require("mongoose");
const plm = require("passport-local-mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/pinterestClone");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  fullname: {
    type: String,
    required: true,

  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  password: {
    type: String,
   
  },
  posts: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Post'
  }],
  dp: {
    type: String, // store image URL or file path
    default: "",
  },



},


);
userSchema.plugin(plm);

module.exports = mongoose.model("User", userSchema);


