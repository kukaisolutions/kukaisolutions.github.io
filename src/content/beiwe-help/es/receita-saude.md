---
title: "Cómo preparar el archivo de Receita Saúde"
key: receita-saude
order: 12
group: setup
---

**Receita Saúde** es el recibo electrónico de la autoridad tributaria de Brasil (Receita Federal) para servicios de salud. Los psicólogos, terapeutas ocupacionales, fonoaudiólogos, fisioterapeutas, médicos y dentistas que cobran como **persona física** (con su propio CPF, el número de contribuyente brasileño) deben emitir uno por cada pago recibido. En vez de escribirlos uno por uno, puede generar en Beiwe un archivo con todos los pagos del período e importarlo en Carnê-Leão Web, el sistema en línea de la Receita Federal.

**Beiwe prepara el archivo, pero no envía nada a la Receita Federal.** Quien lo revisa, lo envía y emite los recibos es el profesional, o alguien con un poder suyo.

Solo los **administradores** de la clínica pueden generar el archivo.

Por ahora, estas pantallas están solo en portugués; los nombres en portugués van en cursiva.

## Para quién es

| Quién recibe el pago de los pacientes | ¿Usa Receita Saúde? |
|---|---|
| El profesional, con su propio CPF | Sí |
| El profesional, a través de su propia empresa (CNPJ) | No: su empresa emite la factura |
| La clínica, con su CNPJ | No: la clínica emite la factura |

Si tiene dudas sobre su caso, consulte a su contador.

## Antes del primer archivo

### 1. El profesional

1. Abra **Registro → Colaboradores** y elija a la persona en **Editar colaborador**.
2. Abra **🧾 Datos fiscales** (*Dados fiscais*).
3. En **Quién recibe el pago de los pacientes** (*Quem recebe o pagamento dos pacientes*), elija **El profesional, con su propio CPF** (*O profissional, no próprio CPF (Receita Saúde)*).
4. Complete el CPF y la ocupación, y guarde.

Si después cambia esta opción, los datos de la opción anterior se borran. Si el profesional va a empezar a cobrar a través de su propia empresa, genere antes los archivos de los pagos recibidos con su CPF.

### 2. Los pacientes

Para cada paciente, la Receita pide el CPF de la persona atendida y el CPF de quien pagó.

1. Abra **Registro → Pacientes** y elija al paciente.
2. Abra **🧾 Datos fiscales** (*Dados fiscais*).
3. Agregue el CPF del paciente. Si paga un responsable, agregue también el CPF del responsable.
4. En **Quién paga las citas** (*Quem paga as consultas*), elija a la persona y guarde.

La Receita exige el CPF de la persona atendida, aunque sea un niño y pague otra persona. Pídaselo al responsable y no use el CPF del responsable en lugar del CPF del niño. Si el paciente no tiene CPF, el recibo no se puede emitir en Receita Saúde: el profesional debe registrar el valor en Carnê-Leão Web.

Si paga una **empresa**, el pago no entra en el archivo: Receita Saúde solo acepta pagos de personas físicas.

Los CPF se guardan cifrados, y Beiwe muestra solo una parte de los números.

## Generar el archivo

1. Abra **Finanzas → 🏥 Receita Saúde** y haga clic en **Exportar a Receita Saúde** (*Exportar para o Receita Saúde*).
2. Elija al profesional y el período. Lo que cuenta es la **fecha del pago**, no la de la cita. Cada archivo acepta hasta 1.000 pagos, todos del mismo año.
3. Si aparece **Falta completar**, haga clic en **Completar** para completar el registro del paciente. Mientras tanto, el pago queda fuera del archivo.
4. Revise la lista y desmarque los pagos que la clínica recibió con su CNPJ.
5. Lea el aviso, marque la casilla y haga clic en **Descargar el archivo** (*Baixar o arquivo*).

El archivo contiene CPF: guárdelo en un lugar seguro y bórrelo después del envío. Beiwe no guarda una copia.

## Enviarlo a la Receita

Antes del primer envío del año, el profesional debe estar registrado en Carnê-Leão Web **para ese año**.

1. El profesional entra en **e-CAC** con su cuenta gov.br (nivel plata u oro) y abre **Carnê-Leão**.
2. En **Escrituração**, hace clic en **Importar Escrituração** y elige el archivo.
3. Hace clic en **Analisar Arquivo** (analizar archivo). Si hay errores, aparecen línea por línea, y todavía no se emite ningún recibo.
4. Si todo está bien, hace clic en **Importar**. En ese momento se emiten los recibos.

## Si algo cambia después

El recibo emitido no refleja los cambios hechos en Beiwe. Si cambia un pago que ya entró en un archivo (por ejemplo, la cita se canceló y el valor pasó a ser crédito del paciente), Beiwe avisa en **Inicio** y en **Finanzas**. En la página de Receita Saúde, elija:

- **El recibo fue cancelado** (*O recibo foi cancelado*), después de cancelarlo en la Receita. El pago, si todavía existe, puede entrar en otro archivo.
- **El recibo está bien** (*O recibo está certo*), si no hay nada que corregir.

La Receita solo permite cancelar un recibo hasta **10 días** después de emitirlo. Pasado ese plazo, consulte a su contador.

**Beiwe no avisa si corrige un CPF o cambia quién paga** después de generar el archivo. En ese caso, cancele el recibo en la Receita. Después, en **Archivos generados** (*Arquivos gerados*), haga clic en el número de pagos del archivo y marque **El recibo fue cancelado** (*O recibo foi cancelado*) en la línea correcta.

Si generó un archivo y no lo envió, haga clic en **No usé este archivo** (*Não usei este arquivo*): sus pagos vuelven a la lista.

## Plazos

- **Regla general:** el recibo debe emitirse en la fecha del pago.
- **Con atraso:** la Receita acepta la emisión hasta el último día de febrero del año siguiente. Para pagos de 2026, hasta el 28/02/2027. Si el recibo es de un mes anterior, puede ser necesario ajustar el impuesto de ese mes en Carnê-Leão.
- **Multa:** no emitir los recibos, o emitirlos con errores, puede generar una multa de R$ 100 por mes.

Por eso, sugerimos generar el archivo con frecuencia, y no solo a fin de año. En caso de duda, consulte a su contador o el [manual de Receita Saúde](https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/manuais/orientacao-tributaria/receita-saude-2.1.pdf) (en portugués, versión 2.1, de octubre de 2025).

Volver a [Primeros pasos](/products/beiwe/es/primeros-pasos/)

¿Dudas? Escríbanos a contato@kukaisolutions.com.
