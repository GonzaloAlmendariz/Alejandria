---
en: personal data protection, informed consent in surveys
alias: [ley 29733, protección de datos personales, consentimiento, datos sensibles, aviso de privacidad, DS 016-2024-JUS, oficial de datos personales, incidente de seguridad, habeas data]
preguntas: ["¿Qué tengo que decirle a la persona antes de encuestarla?", "¿El ingreso es un dato sensible?", "¿Qué hago si se pierde una tableta con datos?"]
respuesta: "Son las reglas para recoger y guardar datos que identifican a alguien. En el Perú, el ingreso, la salud, el origen étnico y la opinión política tienen un cuidado mayor."
figura: datos-personales
confunde:
  - [anonimizar, "**\"No pedí el nombre, así que la ley no se aplica.\"** Es falso si con el teléfono, la dirección o el GPS se sabe quién es. La otra ficha dice cómo quitar esas pistas. Esta, qué se debe hacer mientras estén."]
---
## La idea
La ley peruana (29733) y su reglamento vigente (DS 016-2024-JUS) piden que el consentimiento cumpla cuatro condiciones:

- **Libre.** Puede decir que no. Un obsequio no lo invalida.
- **Previo.** Antes de recoger el primer dato.
- **Expreso.** Una acción clara: decir que sí, firmar o marcar. Una casilla ya marcada no es una acción de la persona.
- **Informado.** Con palabras sencillas: quién es el responsable, para qué se usarán los datos, quién los recibirá, cuánto tiempo se guardan, si puede no contestar y cómo pedir que los borren.

**Datos sensibles.** Entre otros, la ley nombra la salud, la vida sexual, el **origen étnico**, los **ingresos económicos**, la opinión política y religiosa y la afiliación sindical. Casi toda encuesta social tiene alguno. Para esos, el consentimiento va además **por escrito**, con firma manuscrita, digital, electrónica u otra forma que garantice su voluntad.

**Si la base ya no identifica a nadie,** no hace falta consentimiento para usarla. La ley distingue dos maneras:

- **Anonimización:** no se puede volver atrás.
- **Disociación:** hay una llave guardada aparte que permite volver.

**Si algo falla,** como una tableta perdida con datos sensibles, hay **48 horas** para avisar a la autoridad. Todo incidente se documenta.

## Un ejemplo resuelto
Un caso inventado. Una consultora hará 800 entrevistas en casas sobre salud e ingresos. Guardará el teléfono para supervisar y entregará la base a una municipalidad.

| Lo que hace | Lo que necesita |
|:--|:--|
| Pregunta por salud e ingresos | Consentimiento por escrito, por ejemplo con firma en la tableta |
| Guarda el teléfono | Decir para qué, y hasta cuándo |
| Entrega la base | Decir que la municipalidad la recibirá, o entregarla sin nada que identifique |
| Usa tabletas | Clave, cifrado y a quién avisar si se pierde una |

**Lo más simple es separar.** El teléfono y el nombre van en un archivo, con un código. Las respuestas, en otro. El primero lo ve solo quien supervisa y se borra en la fecha prometida. A la municipalidad va el segundo, después de [[anonimizar|revisar que nadie sea reconocible]].

## Problemas
### Pregunta por ingresos
Una encuesta guarda el DNI y pregunta cuánto gana la persona. Al inicio, la entrevistadora lee el aviso y anota "aceptó verbalmente". ¿Qué falta?
:::opciones
- Un consentimiento por escrito, porque el ingreso es un dato sensible :: Correcto. Puede ser una firma en la tableta. La otra salida es no guardar el DNI ni nada que identifique.
- Nada: aceptó antes de empezar :: Es previo y expreso. Para un dato sensible la norma pide además que conste por escrito.
- La firma de un testigo :: No es lo que pide la norma.
:::
:::pista
Busca el ingreso en la lista de datos sensibles.
:::
:::solución
La primera.
:::
### Tableta perdida
El martes a las 3 de la tarde se pierde una tableta con 60 entrevistas de salud y los teléfonos de cada persona. ¿Hasta cuándo hay para avisar a la autoridad?
:::opciones
- El jueves a las 3 de la tarde :: Correcto. Son 48 horas, y hay datos sensibles.
- Fin de mes, con el informe de campo :: El plazo corre desde que se conoce el incidente.
- No hace falta, porque la tableta tenía clave :: La clave baja el daño y se menciona en el aviso. El incidente se documenta igual, y con datos sensibles lo prudente es avisar.
:::
:::pista
Son 48 horas.
:::
:::solución
La primera. Conviene tener escrito desde antes quién avisa y con qué datos.
:::

## Cuándo no vale
- **Esta ficha no es asesoría legal.** Resume artículos leídos en diciembre de 2026. La norma puede cambiar, y hay excepciones que aquí no están.
- **Cumplir la ley no es lo mismo que cuidar a la gente.** Una base legal puede hacer daño igual. Ve [[etica-evaluacion|ética de la evaluación]].
- **Otros países tienen otras reglas.** Un financiador europeo puede pedir también las suyas.
- **Un aviso de dos páginas no informa.** Se lee en un minuto, y el texto completo queda a mano.
- **Las grabaciones y las fotos identifican.** La voz también.
- **Hay permiso para compartir y falta decidir cómo.** Las opciones están en [[acceso-datos]].

## En R
```r
base <- data.frame(nombre = c("A. Quispe", "B. Rojas"), telefono = c("900000001", "900000002"), ingreso = c(1200, 2500))
set.seed(51)
base$codigo <- sample(100000:999999, nrow(base))              # al azar, no en el orden de la lista
llave <- base[c("codigo", "nombre", "telefono")]              # guardada aparte
analisis <- base[order(base$codigo), c("codigo", "ingreso")]  # lo que se usa y se entrega
names(analisis)
```

## Para el informe
:::anota
"Las personas {1:firmaron su consentimiento en la tableta}, con información sobre el uso y el destino de los datos. {2:Los datos de contacto se guardan aparte y se eliminarán el 30 de junio}."
1 arriba | la forma, no solo que hubo permiso
2 abajo | una fecha, no "oportunamente"
:::

## Dónde leerlo
- <a href="https://www.congreso.gob.pe/Docs/DGP/DIDP/files/ds_016-2024-jus.pdf" target="_blank" rel="noreferrer">Decreto Supremo 016-2024-JUS</a>, el reglamento. Consentimiento en los artículos 2 a 8, e incidentes en los artículos 34 a 36.
- <a href="https://lpderecho.pe/ley-proteccion-datos-personales-ley-29733-actualizada/" target="_blank" rel="noreferrer">Ley 29733, texto actualizado</a>. Las definiciones están en el artículo 2, y las excepciones al consentimiento, en el 14.
