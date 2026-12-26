---
en: public spending by place
simbolos: ["G", "P"]
alias: [Consulta Amigable, SIAF, gasto per cápita, devengado por distrito, gasto del MEF, cuánto gasta mi municipio]
preguntas: ["¿Dónde veo cuánto gasta un distrito?", "¿Por qué el gasto del municipio no es todo lo que se gasta ahí?"]
respuesta: "La Consulta Amigable del MEF muestra el gasto de cada entidad. Para saber cuánto se gasta en un lugar hay que sumar los tres niveles de gobierno."
formula: |
  $$\text{por persona}=\frac{\n{1}{G_L+G_R+G_N}}{\n{2}{P}}$$
  1 arriba | gasto local, regional y nacional en ese lugar
  2 abajo | personas que viven ahí
  lee | el gasto por persona es lo que gastan los tres niveles de gobierno en el lugar, entre la gente que vive ahí.
figura: gasto-lugar
confunde:
  - [avance-presupuesto, "**\"El municipio gastó 6 millones, así que en el distrito se gastaron 6.\"** Es falso. Faltan el colegio, la posta y la carretera, que casi siempre pagan otros."]
---
## La idea
La **Consulta Amigable** del Ministerio de Economía es pública, gratuita y se actualiza a diario. Dice cuánto dinero tiene cada entidad, en qué lo gasta y cuánto lleva. Se puede bajar a Excel.

Tiene dos puertas que parecen la misma:

- **¿Quién gasta?** Ordena por entidad. Sirve para mirar un municipio.
- **¿Dónde se gasta?** Ordena por departamento. Sirve para mirar un lugar.

**Qué columna usar:**

| Columna | Qué dice |
|---|---|
| PIA | con cuánto empezó el año |
| PIM | con cuánto quedó después de los cambios |
| Devengado | lo que ya se debe pagar, porque se recibió el bien o servicio |
| Girado | lo que se mandó pagar |

Para "cuánto se gastó" se usa casi siempre el **devengado.**

Y un cuidado más: el sistema dice que se pagó. **No dice que la obra exista ni que sirva.**

## Un ejemplo resuelto
Un distrito de 4000 personas, con cifras inventadas en millones de soles. El municipio gastó 6. La región pagó 9 en docentes y la posta. El gobierno nacional, 5 en una carretera y programas sociales.
:::anota
$$\frac{\n{1}{(6+9+5)\cdot1\,000\,000}}{\n{2}{4000}}=\n{3}{5000}$$
1 arriba | 20 millones, no 6
2 abajo | habitantes
3 abajo | soles por persona
:::
Con solo el municipio saldrían 1500 soles, y el informe diría que ahí casi no llega el Estado. **Llega por otras puertas.**

## Problemas
### Gasto por persona
En un distrito de 10 000 personas, el municipio gastó 8 millones, la región 15 y el gobierno nacional 7. ¿Cuántos soles por persona son?
:::respuesta 3000
Correcto.
:::
:::si 800
Es solo el municipio. Faltan los otros dos niveles.
:::
:::pista
Suma los tres.
:::
:::solución
$30\,000\,000/10\,000=3000$.
:::
### Crecimiento con precios
El gasto pasó de 20 a 23 millones en tres años. Los precios subieron 15 % en ese tiempo. ¿Cuánto creció de verdad, en porcentaje?
:::respuesta 0
Correcto.
:::
:::si 15
Es el aumento en soles. Los precios subieron lo mismo.
:::
:::pista
¿Cuánto comprarían los 23 a precios del primer año?
:::
:::solución
$23/1.15=20$. Compra lo mismo que antes.
:::
### Obra terminada
La consulta muestra una obra con 100 % devengado. ¿Qué se puede escribir en el informe?
:::opciones
- Que se reconoció el pago de todo lo presupuestado :: Correcto. Es lo que el sistema registra.
- Que la obra está terminada :: Puede faltar un ambiente o el agua. Eso se ve en campo.
- Que la obra funciona :: El gasto no dice nada del uso.
:::
:::pista
¿Qué registra un sistema de pagos?
:::
:::solución
La primera. Para la obra hay que ir o buscar el acta de recepción.
:::

## Cuándo no vale
- **Gasto sin lugar claro.** Una compra nacional de vacunas puede figurar en la capital aunque se use en todo el país.
- **Distritos muy chicos.** Una sola obra triplica el gasto por persona de un año. Conviene promediar tres o cuatro.
- **Lo que no pasa por el presupuesto.** Obras por impuestos, cooperación y concesiones pueden quedar fuera.

## Para el informe
:::anota
"En 2025 se devengaron {1:5000 soles por persona, sumando los tres niveles de gobierno}. {2:Consulta Amigable del MEF, revisada el 10 de marzo de 2026}."
1 arriba | qué se sumó
2 abajo | cambia a diario, por eso la fecha
:::

## Dónde leerlo
- Ministerio de Economía y Finanzas, <a href="https://www.mef.gob.pe/contenidos/siaf/manuales/MU_CA_seguimiento_ejecucion_ppto.pdf" target="_blank" rel="noreferrer">manual de la Consulta Amigable</a>.
- Mesa de Concertación, <a href="https://www.mesadeconcertacion.org.pe/storage/documentos/2022-02-24/que-es-la-consulta-amigable-del-mef23febrero.pdf" target="_blank" rel="noreferrer">qué es la Consulta Amigable</a>. Explica cada columna.
