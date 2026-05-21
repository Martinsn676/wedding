import { orderHandler } from "./orderHandler.mjs";

export const amountAdder = {
  init() {
    this.tableDiv = document.getElementById("table-adder");
    this.chairDiv = document.getElementById("chair-adder");
    this.locations = [this.tableDiv, this.chairDiv];
    this.build();
  },
  build() {
    this.locations.forEach((location) => {
      const container = document.createElement("div");
      container.classList = "custom-adder flex-row align";
      const input = document.createElement("input");
      input.type = "number";
      input.value = 0;
      const minus = document.createElement("button");
      minus.innerHTML = `<i class="bi bi-dash-lg"></i>`;
      minus.classList = "minus-button";
      const pluss = document.createElement("button");
      pluss.innerHTML = `<i class="bi bi-plus-lg"></i>`;
      pluss.classList = "pluss-button";
      minus.addEventListener("click", () => {
        if (Number(input.value) - 1 < 0) return;
        input.value--;
        saveChange();
      });
      pluss.addEventListener("click", () => {
        if (Number(input.value) + 1 > Number(location.dataset.max)) return;
        input.value++;
        saveChange();
      });
      input.addEventListener("change", () => {
        if (Number(input.value) < 0) input.value = 0;
        if (Number(input.value) > Number(location.dataset.max))
          input.value = location.dataset.max;
        saveChange();
      });
      container.append(minus, input, pluss);
      location.append(container);
      function saveChange() {
        orderHandler.content[location.dataset.item].count = input.value;
        orderHandler.refresh();
      }
    });
  },
};
