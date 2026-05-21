import { amountAdder } from "./modules/adder.mjs";
import { orderHandler } from "./modules/orderHandler.mjs";

export const mainHandler = {
  init() {
    this.header = document.getElementById("header");
    this.main = document.getElementById("main");
    this.footer = document.getElementById("footer");
    amountAdder.init();
    orderHandler.init();
  },
  buldHeader() {},
};
mainHandler.init();
