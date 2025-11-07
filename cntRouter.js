const { Router } = require("express");
const { createContact, allContact, singleContact, deleteContact, updateContact } = require("./cntController");

const router = Router();

// CRUD routes
router.post("/contact", createContact);
router.get("/contact", allContact);
router.get("/contact/:id", singleContact);
router.patch("/contact/:id", updateContact);
router.delete("/contact/:id", deleteContact);

module.exports = router;



