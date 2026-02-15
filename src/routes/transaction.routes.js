const { Router } = require("express");
const authMiddleware = require("../middleware/auth.middleware");
const transactionController = require("../controllers/transaction.controller");

const transactionRouter = Router();

/**
 * -post/api/transaction
 * -create a new transaction
 * -protected route
 */

transactionRouter.post(
  "/",
  authMiddleware.authMiddleware,
  transactionController.createTransaction,
);
/**
 * -POST /api/transaction/system/initial-fund
 * -create initial funds from system user
 
 */
transactionRouter.post(
  "/system/initial-fund",
  authMiddleware.authSytemUseerMiddleware,
  transactionController.createInitialFundsTransaction,
);
module.exports = transactionRouter;
