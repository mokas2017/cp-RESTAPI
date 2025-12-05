//import express
const express = require('express');
//import controllers functions
const { addUser, getAllUsers ,getOneUser,updateUser,deleteUser} = require('../controllers/user.controller');
//create router
const router = express.Router();

// post for save new user
router.post("/add", addUser );
//get for all users
router.get("/all", getAllUsers );
//get for one user
router.get("/:id", getOneUser);
//put for update user
router.put("/:id", updateUser);
//delete for delete user
router.delete("/:id", deleteUser);
//export router
module.exports = router;
