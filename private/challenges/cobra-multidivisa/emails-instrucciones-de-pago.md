# Emails para tus clientes (45 MIN CHALLENGE · PRO)

Ejemplo inventado: Lumora Health Inc. Cambia los [corchetes] por tus datos.
Regla de seguridad: los datos bancarios se confirman siempre por una segunda vía (llamada o plataforma), nunca solo por email.

## 1. Pedir el pago por ACH
```
Subject: Updated payment details – ACH (USD)

Hi [Name],

From the next invoice, please pay via ACH to my USD account details below (no wire/SWIFT needed):

Account holder: [Your full name]
Bank name: [as shown in your Wise account]
ACH routing number: [9 digits]
Account number: [account number]
Account type: Checking

If your system can only send wires, use the wire routing number shown in the same account.
To confirm these details, I'll send you the same information from my usual email and we can confirm by phone: please don't accept any change of bank details by email alone.

Thanks,
[Your name]
```

## 2. Cambio de datos bancarios (con verificación)
```
Subject: Change of payment details – please verify by phone

Hi [Name],

I've opened a new USD account and would like future invoices paid there.
For security, please don't update anything based on this email alone: I'll call you on [date/time] from my usual number to confirm the new details,
or you can confirm them in [Deel / your payments portal].
The new details will also appear on my next invoice (2027-00X).

Thanks,
[Your name]
```

## 3. Pedir que el pago vaya por Deel
```
Subject: Paying invoices through Deel

Hi [Name],

Since you already use Deel for other contractors, could my monthly payment go through Deel as well?
I'd withdraw in USD to my own account, which avoids wire fees on both sides.

Thanks,
[Your name]
```

## 4. Recordatorio de factura vencida
```
Subject: Invoice 2027-00X – payment reminder

Hi [Name],

A quick reminder that invoice 2027-00X (USD [amount]) was due on [date].
Could you let me know when the payment is scheduled? Payment details (ACH) are on the invoice.

Thanks,
[Your name]
```

## Versión en español del email 1
```
Asunto: Nuevos datos de pago – ACH (USD)

Hola, [Nombre]:

A partir de la próxima factura, ¿podéis pagarme por ACH a estos datos en USD (sin wire ni SWIFT)?
Titular: [Tu nombre] · Banco: [el que indique tu cuenta] · ACH routing: [9 dígitos] · Cuenta: [número] · Tipo: Checking.
Te lo confirmo también por teléfono: no aceptéis cambios de datos solo por email.

Gracias,
[Tu nombre]
```

## Prompt para auditar un cobro (Claude o ChatGPT)
```
Te pego los movimientos de un cobro en dólares (importe enviado, importe recibido en euros, comisiones y fecha/hora).
Calcula:
1) el tipo de cambio efectivo (EUR recibidos / USD enviados);
2) el coste total en euros frente al tipo medio que te doy: [tipo medio del día];
3) qué parte es comisión visible y qué parte es margen en el tipo de cambio;
4) el coste en % y lo que supondría en 12 cobros iguales.
No inventes tarifas: usa solo los datos que te pego.
```
