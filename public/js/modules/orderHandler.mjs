export const orderHandler = {
  init() {
    this.mainContainer = document.getElementById("bestilling");
    this.content = {
      chair1: {
        name: "Stol",
        namePlural: "Stoler",
        count: 0,
        price: 30,
        buyPrice: 175,
      },
      table1: {
        name: "Bord",
        namePlural: "Bord",
        count: 0,
        price: 90,
        buyPrice: 450,
      },
    };
    this.build();
    this.mainContainer.addEventListener("submit", (e) => {
      e.preventDefault();
      orderHandler.submitAction(this.mainContainer);
    });
  },
  build() {
    const topContainer = document.createElement("div");
    topContainer.className = "top-container";
    this.orderContentDisplay = document.createElement("div");
    this.orderContentDisplay.className = "order-display";
    this.orderContentDisplay.innerHTML = "sadsad";
    const orderDetailsContainer = document.createElement("div");
    orderDetailsContainer.classList = "order-details";
    const today = new Date().toISOString().split("T")[0];

    const fromDate = createFormDiv({
      text: "Ønsket fra dato",
      name: "startDate",
      required: true,
      type: "date",
    });

    const toDate = createFormDiv({
      text: "Ønsket til dato",
      name: "endDate",
      required: true,
      type: "date",
    });
    console.log(fromDate);
    orderDetailsContainer.append(fromDate, toDate);
    const startDateInput = orderDetailsContainer.querySelector(
      `input[name="startDate"]`,
    );
    const endDateTinput = orderDetailsContainer.querySelector(
      `input[name="endDate"]`,
    );
    startDateInput.min = today;
    orderDetailsContainer;
    startDateInput.addEventListener("change", (e) => {
      endDateTinput.min = e.target.value;
    });
    endDateTinput.min = today;
    topContainer.append(this.orderContentDisplay, orderDetailsContainer);

    const bottomContainer = document.createElement("div");
    bottomContainer.className = "bottom-container";
    const customerDetailsContainer = document.createElement("div");
    customerDetailsContainer.className = "flex-column align";
    const submitButton = document.createElement("button");
    submitButton.type = "submit";
    submitButton.textContent = "Send uforpliktende forespørsel";
    submitButton.className = "bootstrap-btn bootstrap-btn-primary";
    customerDetailsContainer.append(
      createFormDiv({
        text: "Navn",
        name: "name",
        required: true,
      }),
      createFormDiv({
        text: "Telefon",
        name: "tel",
        required: true,
        type: "tel",
      }),
      createFormDiv({
        text: "E-post",
        name: "email",
        required: true,
        type: "email",
      }),
      createFormDiv({
        text: "Adresse",
        name: "address",
        required: true,
      }),
      createFormDiv({
        text: "Melding",
        name: "message",
        textarea: true,
      }),
      submitButton,
    );

    customerDetailsContainer
      .querySelectorAll(".formDiv .form-input")
      .forEach((input) => {
        input.addEventListener("input", () => {
          const wrapper = input.closest(".formDiv");

          if (input.value.trim()) {
            wrapper.classList.add("has-value");
          } else {
            wrapper.classList.remove("has-value");
          }
        });
      });
    bottomContainer.append(customerDetailsContainer);
    this.mainContainer.append(topContainer, bottomContainer);
    this.refresh();
  },
  refresh() {
    console.log("refres");
    const newContent = document.createDocumentFragment();
    let finalTotal = 0;
    let buyFinalTotal = 0;
    for (const a in this.content) {
      const { name, namePlural, count, price, buyPrice } = this.content[a];
      const line = document.createElement("span");
      let total = count * price;
      finalTotal += total;
      buyFinalTotal += count * buyPrice;
      line.className = "line flex-row align";
      line.innerHTML = `<span class="description">${count > 1 ? namePlural : name} x ${count}</span><span class="total">${total} kr</span>`;
      newContent.append(line);
    }
    const line = document.createElement("span");
    line.className = "line flex-row align total-line";

    line.innerHTML = `<span class="description">Totalt for 2-5 dager</span><span class="total">${finalTotal} kr</span>`;
    const lineBuy = document.createElement("span");
    lineBuy.className = "line flex-row align ";
    lineBuy.innerHTML = `<span class="description">Ca. nypris i butikk</span><span class="total total-buy">${buyFinalTotal} kr</span>`;

    newContent.append(line, lineBuy);
    this.orderContentDisplay.replaceChildren(newContent);
  },
  async submitAction(form) {
    form
      .querySelectorAll(".form-input")
      .forEach((input) => (input.disabled = true));

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    console.log("Form is valid", form.checkValidity());
    const formData = getFormData(form);

    formData.items = this.content;

    const response = await fetch("/.netlify/functions/send-order-email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const emailResponse = await response.json();

    if (emailResponse.ok) {
      form
        .querySelectorAll("form-input")
        .forEach((input) => (input.disabled = true));
    }
  },
};
function createFormDiv({ text, name, type = "text", textarea, required }) {
  const formDiv = document.createElement("label");
  formDiv.className = "flex-row align formDiv";
  const label = document.createElement("span");
  label.textContent = text;
  let dateSelect;
  if (textarea) {
    dateSelect = document.createElement("textarea");
  } else {
    dateSelect = document.createElement("input");
    dateSelect.type = type;
  }
  //   if (required) dateSelect.required = required;
  dateSelect.className = "bootstrap-input form-input";

  dateSelect.name = name;
  formDiv.append(label, dateSelect);
  return formDiv;
}
function getFormData(place) {
  const formData = new FormData();
  place.querySelectorAll("input, select, textarea").forEach((input) => {
    if (input.type === "checkbox") {
      formData.append(input.name, input.checked);
    } else {
      formData.append(input.name, input.dataset.realValue || input.value);
    }
  });

  const orderData = {};
  formData.forEach((value, key) => {
    orderData[key] = value;
  });

  return orderData;
}
