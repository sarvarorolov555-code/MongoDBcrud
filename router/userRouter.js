const router = require('express').Router();
const userController = require('../controller/userController');

router.get("/all", userController.getAllUser);
router.get("/one/:id", userController.getOneUser);
router.post("/one", userController.createOneUser);
router.post("/many", userController.createManeyUser);
router.put("/one/:id", userController.updateOneUser);
router.delete("/one/:id", userController.deleteOneUser);

module.exports = router;
