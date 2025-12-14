const express = require("express");
const router = express.Router();
const controller = require("../controllers/registrationController");

router.post("/", controller.registerForEvent);
router.get("/", controller.getAllRegistrations);
router.delete("/:id", controller.deleteRegistration);

module.exports = router;
