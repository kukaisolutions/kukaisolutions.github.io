---
title: "Cómo firmar informes y diarios con su propia firma (gov.br o certificado digital)"
key: assinar-documentos
order: 10
group: setup
---

Los PDF de informes y diarios generados en Beiwe ya salen con una firma electrónica de la plataforma y un sello de tiempo. Sirven para verificar si el archivo fue alterado y cuándo fue firmado. Esta firma **no es la firma del profesional**.

Cuando un documento necesite la firma del profesional, por ejemplo un dictamen, un certificado o un informe entregado a la escuela, al seguro de salud o a otro profesional, usted puede añadirla al PDF, fuera de Beiwe. La firma de la plataforma sigue siendo válida.

Corresponde al profesional verificar qué firma se exige en cada caso, según las normas de su consejo profesional.

## Antes de empezar

- **Solo los PDF firmados en Beiwe a partir del 03/12/2026 aceptan otra firma.** Los anteriores están bloqueados para cambios. Algunos programas los firman igualmente, pero eso invalida la firma de la plataforma. Para firmar un documento antiguo, genere el PDF de nuevo (vea abajo).
- Use **su propia** firma: la cuenta gov.br a su nombre, su certificado e-CPF o, si corresponde, el certificado e-CNPJ de la clínica. No use el certificado de otra persona o empresa.

## Qué firma usar

| Firma | Qué necesita | Dónde firmar |
|---|---|---|
| **gov.br** (firma electrónica avanzada) | cuenta gov.br de nivel **plata** (prata) u **oro** (ouro) | gratis, en el [Firmador gov.br (Assinador gov.br)](https://assinador.iti.br) |
| **Certificado digital ICP-Brasil** (firma electrónica cualificada) | un certificado e-CPF (o el e-CNPJ de la clínica), en archivo, tarjeta o token | en el programa de firma de su certificado. Elija el formato **PAdES**, que firma dentro del PDF |

Si el programa solo ofrece el formato **CAdES**, crea un archivo separado `.p7s`. La firma es válida, pero quien la recibe necesita ese archivo y un validador para comprobarla. Prefiera PAdES, que mantiene todo en un solo PDF.

## Paso a paso

### 1. Descargue el PDF firmado por Beiwe

**Informe:**
1. En **Expedientes** (*Prontuários*), elija el paciente y genere el informe con **📄 Generar PDF** (*Gerar PDF*).
2. Haga clic en **☁️ Guardar en la nube** (*Salvar na nuvem*). Beiwe firma el PDF en ese momento.
3. En **Documentos guardados** (*Documentos Salvos*), abra la fecha del informe y haga clic en **⬇️ Descargar** (*Baixar*).

El botón **⬇️ Descargar** que aparece justo después de **Generar PDF**, antes de guardar, descarga un borrador sin la firma de la plataforma. Para firmar, descargue siempre el informe guardado.

**Diario:**
1. Añada la entrada con **➕ Añadir entrada y generar PDF** (*Adicionar entrada e gerar PDF*), o use **📄 Generar PDF de las entradas existentes** (*Gerar PDF das entradas existentes*). El diario se firma en ese momento.
2. Haga clic en **⬇️ Descargar** debajo de la vista previa del PDF.

### 2. Firme el PDF

**Con gov.br:**
1. Acceda al [Firmador gov.br](https://assinador.iti.br) e inicie sesión con su cuenta gov.br.
2. Suba el PDF descargado de Beiwe.
3. Elija dónde aparecerá la firma en la página y solicite firmar. gov.br envía un código a su celular: escríbalo en la página para confirmar.
4. Descargue el PDF firmado.

**Con certificado digital:** abra el PDF en el programa de firma de su certificado, elija el formato **PAdES** y firme.

### 3. Compruebe las firmas

Suba el PDF firmado al [Validador del ITI](https://validar.iti.gov.br). El resultado esperado es:

- **Estado de la firma: Aprobado** (*Status de assinatura: Aprovado*) para su firma;
- **Cantidad de firmas: 2** (*Quantidade de assinaturas: 2*): la suya y la de Beiwe.

El validador cuenta la firma de Beiwe, pero muestra los detalles solo de la suya. Es normal: la firma de la plataforma usa un certificado propio de Kukai Solutions, que no forma parte de la cadena del gobierno (ICP-Brasil o gov.br).

### 4. Guarde el documento firmado

El PDF firmado queda en su computadora. Si la clínica quiere guardarlo en el expediente, súbalo en **Expedientes → Subir nueva información** (*Prontuários → Upload de Novas Informações*), en una carpeta que acepte PDF.

## Documento generado antes del 03/12/2026

Estos PDF están bloqueados para nuevas firmas. Para firmar:

- **Informe:** genere y guarde el informe de nuevo, con el mismo contenido. El nuevo PDF tendrá la fecha de firma de hoy.
- **Diario:** haga clic en **📄 Generar PDF de las entradas existentes**. El nuevo PDF reúne todas las entradas.

Después, siga el paso a paso de arriba.

## Diarios: cada entrada muestra quién la escribió

En el PDF del diario, cada entrada muestra el nombre del terapeuta que la escribió. El encabezado muestra quién generó el documento. En las entradas antiguas, sin ese registro, aparece "Terapeuta: no registrado" (*Terapeuta: não registrado*).

Para completar el terapeuta de esas entradas, abra el diario en **Expedientes → Documentos guardados** y edite cada entrada. El administrador también puede completar de una vez todas las entradas sin registro, en **Terapeuta de las entradas sin registro** (*Terapeuta das entradas sem registro*). Después, genere de nuevo el PDF del diario.

Volver a [Primeros pasos](/products/beiwe/es/primeros-pasos/)

¿Dudas? Escríbanos a contato@kukaisolutions.com.
