import { Router } from "express";
const router = Router();
import { createAccount } from "../controller/accountController.js";
import { getAllAccounts } from "../controller/accountController.js";
import { getAccountById } from "../controller/accountController.js";
import { updateAccount } from "../controller/accountController.js";
import { deleteAccount } from "../controller/accountController.js";

// Create a new account
router.post("/accounts", createAccount);
router.get("/", getAllAccounts);
router.get("/:id", getAccountById);
router.put("/:id", updateAccount);
router.delete("/:id", deleteAccount);

export default router;