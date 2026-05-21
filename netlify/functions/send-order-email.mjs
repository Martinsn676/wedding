import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY2);

export async function handler(event) {
  console.log(process.env.RESEND_API_KEY2);
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ ok: false, message: "Method not allowed" }),
    };
  }

  try {
    const data = JSON.parse(event.body || "{}");
    console.log(data);

    const {
      name,
      email,
      phone,
      startDate,
      endDate,

      message,
    } = data;

    // if (!name || !email || !startDate || !endDate) {
    //   return {
    //     statusCode: 400,
    //     body: JSON.stringify({
    //       ok: false,
    //       message: "Mangler påkrevde felt.",
    //     }),
    //   };
    // }
    let itemString = "";
    for (const a in data.items) {
      const item = data.items[a];
      itemString += `${item.count} x ${a} for ${item.count * item.price}`;
    }
    const from = "Valdres Bord & Stolutleie <utleie@craftedbymartin.com>";

    await resend.emails.send({
      from,
      to: "utleie@craftedbymartin.com",
      replyTo: email,
      subject: `Ny forespørsel fra ${name}`,
      text: `
Ny utleieforespørsel

Navn: ${name}
E-post: ${email}
Telefon: ${phone || "Ikke oppgitt"}

Fra dato: ${startDate}
Til dato: ${endDate}

Varer:
<ul>
${itemString}
</ul>
Melding:
${message || "Ingen melding"}
  `,
      html: `
    <h2>Ny utleieforespørsel</h2>

    <p><strong>Navn:</strong> ${name}</p>
    <p><strong>E-post:</strong> ${email}</p>
    <p><strong>Telefon:</strong> ${phone || "Ikke oppgitt"}</p>

    <p><strong>Fra dato:</strong> ${startDate}</p>
    <p><strong>Til dato:</strong> ${endDate}</p>

    <p><strong>Melding:</strong></p>
    <p>${message || "Ingen melding"}</p>
  `,
    });

    await resend.emails.send({
      from,
      to: email,
      subject: "Vi har mottatt forespørselen din",
      text: `
Hei ${name},

Takk for forespørselen din.

Vi har mottatt ønsket ditt om leie av bord og/eller stoler fra ${startDate} til ${endDate}.

Vi svarer deg så snart vi kan for å bekrefte om datoen er ledig.

Vennlig hilsen
Valdres Bord & Stolutleie
craftedbymartin.com
  `,
      html: `
    <h2>Takk for forespørselen din</h2>

    <p>Hei ${name},</p>

    <p>
      Vi har mottatt ønsket ditt om leie av bord og/eller stoler
      fra <strong>${startDate}</strong> til <strong>${endDate}</strong>.
    </p>

    <p>
      Vi svarer deg så snart vi kan for å bekrefte om datoen er ledig.
    </p>

    <p>
      Vennlig hilsen<br>
      Valdres Bord & Stolutleie<br>
      craftedbymartin.com
    </p>
  `,
    });

    return {
      statusCode: 200,
      body: JSON.stringify({
        ok: true,
        message: "Forespørselen ble sendt.",
      }),
    };
  } catch (error) {
    console.error(error);

    return {
      statusCode: 500,
      body: JSON.stringify({
        ok: false,
        message: "Noe gikk galt ved sending.",
      }),
    };
  }
}
