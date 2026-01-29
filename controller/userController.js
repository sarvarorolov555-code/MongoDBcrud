const userModel = require('../model/userModel');

module.exports = {
    // GET user/all --> barcha userlarni olish
    // getAllUser --> funksiya
    getAllUser: async (req, res) => {
        const allUser = await userModel.find();
        res.json(allUser);
    },

    // GET user/one/:id --> bitta userni olish
    // getOneUsers --> funksiya
    getOneUser: async (req, res) => {
        const oneUser = await userModel.findById(req.params.id);
        res.json(oneUser);
    },

    // POST user/one --> bitta userni yaratish
    // createOneUser --> funksiya
    createOneUser: async (req, res) => {
        const newUser = new userModel(req.body);
        await newUser.save();
        res.json(newUser);
    },

    // POST user/money --> bir nechta userlarni yaratish
    // createManyUser --> funksiya
    createManeyUser: async (req, res) => {
        const newUsers = await userModel.insertMany(req.body);
        res.json(newUsers);
    },

    // PUT user/one/:id --> bitta userni yangilash
    // updateOneUser --> funksiya
    updateOneUser: async (req, res) => {
        const updateOneUser = await userModel.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json(updateOneUser);    
    },

    // DELETE user/one/:id --> bitta userni o'chirish
    // deleteOneUser --> funksiya
    deleteOneUser: async (req, res) => {
        const deleteOneUser = await userModel.findByIdAndDelete(req.params.id);
        res.json(deleteOneUser);
    }
}
