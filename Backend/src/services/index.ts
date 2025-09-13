import Container from "typedi";
import { UserService } from "./UserService";
import { PortfolioService } from "./PortfolioService";
import { TransactionService } from "./TransactionService";

export const userService = Container.get(UserService);
export const portfolioService = Container.get(PortfolioService);
export const transactionService = Container.get(TransactionService);
