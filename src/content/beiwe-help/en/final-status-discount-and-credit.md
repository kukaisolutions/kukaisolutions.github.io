---
title: "Final status, discounts and patient credit"
key: status-final-desconto-e-credito
order: 11
group: setup
---

How Beiwe works out what each appointment owes, and what to do when the amount agreed is different: no-shows and cancellations, agreements with a discount, and overpayments.

The Finance screens are in Portuguese only for now, so the Portuguese names are given in italics.

## What each appointment owes

When an appointment reaches a **final status** (see [How to add a service and its statuses](/products/beiwe/en/add-service-and-statuses/)), it goes into **Finance** with the amount due:

**amount due = the patient's price for the service × the status's % of the price**

For example, a price of R$ 200 and a No-show status at 50%: R$ 100. Cents are truncated, never rounded up.

The appointment keeps the % it had when it reached the status: if the clinic later changes the status's %, this appointment's amount doesn't change. If the appointment moves to another final status, it takes the new status's %.

## Appointments with R$ 0 to pay

An appointment with a final status at 0% (a cancellation, for example), or with a price of R$ 0, is settled automatically. To keep the tables clean, it is hidden in Finance. To see it, tick **Show appointments with R$ 0 to pay** (*Mostrar consultas com R$ 0 a pagar*) in **💳 Payments** (*Pagamentos*); next to it, you see how many are hidden.

## Settle with a discount (agreements)

**Administrators** only. Use it when the clinic agrees with the family on less than the amount due, or on an exemption:

1. Open **Finance → 💳 Pagamentos → Registrar pagamento** (record a payment) and choose the patient.
2. On the appointment's row, tick **Settle with a discount** (*Quitar com desconto*).
3. In **Reason** (*Motivo*), write why (at least 5 characters).
4. In **Amount paid** (*Valor pago*), type the amount agreed that is being paid now (it can be 0), and check the **Payment date** (*Data pagamento*).
5. Click **Record payments** (*Registrar pagamentos*).

The amount paid is recorded as a payment, and what's left is recorded as a **discount**, with the reason, who gave it and when. The appointment then shows as **Settled with a discount** (*Quitado com desconto*). Receipts and amounts received count payments only, never the discount. If the amount typed covers everything left, it isn't a discount: record it as a normal payment, without ticking the option.

**To undo it:** below, in the **Settled with a discount** table (*Quitadas com desconto*), click **↩️ Undo** (*Desfazer*). Only the discount goes: the payments stay, and the charge is open again.

Tip: if the clinic always charges the same no-show or cancellation fee, use a final status with the right % instead of giving a discount appointment by appointment.

## Patient credit

When the patient paid **more than is due**, the difference becomes **credit**. It happens, for example, when an appointment paid as Completed (R$ 200) later moves to Cancelled at 0%, or back to a status that isn't final.

The credit shows:

- in **Finance**, when you choose the patient in **Registrar pagamento** (💳 *Crédito de …*), and on the appointment's row (*Pago · crédito R$ …*);
- in **Patient Records**, under **Appointments of …** (*Consultas de …*).

For now, Beiwe doesn't use the credit by itself: agree with the patient whether the amount is refunded or used for another appointment (in that case, record it as that appointment's payment).

Back to [Getting started](/products/beiwe/en/getting-started/)

Questions? Write to us at contato@kukaisolutions.com.
