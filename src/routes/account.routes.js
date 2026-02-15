const express = require("express");
const authMiddleware = require("../middleware/auth.middleware");
const accountController = require("../controllers/account.controller");
const router = express.Router();
/**
 * -post /api/account
 * -Create a new account
 * - protected route
 */
router.post(
  "/",
  authMiddleware.authMiddleware,
  accountController.createAccountController,
);
/**
 * -get /api/account
 * -Get all accounts fo the logged in user
 * -protected route
 */
router.get(
  "/",
  authMiddleware.authMiddleware,
  accountController.getUserAccountsController,
);
/**
 * -get /api/account/balance/:accountId
 
 */
router.get(
  "/balance/:accountId",
  authMiddleware.authMiddleware,
  accountController.getAccountBalanceController,
);
module.exports = router;
