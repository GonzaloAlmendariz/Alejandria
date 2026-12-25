---
en: five safes, data access
simbolos: []
alias: [cinco seguridades, five safes, acceso a datos, convenio de uso de datos, laboratorio seguro, niveles de acceso, compartir una base]
preguntas: ["¿Entrego la base o dejo que la usen en mi oficina?", "¿Qué pongo en un convenio de uso?"]
respuesta: "La protección no depende solo del archivo. También cuenta quién lo usa, para qué, en qué lugar y qué se lleva. Si una parte es débil, se refuerzan otras."
confunde:
  - [datos-personales, "Trata del permiso que dio la persona y de la ley. Aquí se decide cómo se entrega lo que ese permiso deja compartir."]
  - [utilidad-base, "Allí se mide lo que perdió el archivo. Con más control en el acceso se puede quitar menos."]
---
## La idea
Hay dos extremos: publicar un archivo muy recortado o no dar nada. Entre los dos hay muchas opciones, y se arman con **cinco preguntas:**

| Pregunta | Se cuida con |
|:--|:--|
| **Datos:** ¿se puede reconocer a alguien? | Anonimización |
| **Proyecto:** ¿para qué se usarán? | Una solicitud y un comité |
| **Personas:** ¿quién los usa? | Capacitación y firma |
| **Lugar:** ¿dónde se usan? | Una computadora sin internet, un servidor propio |
| **Resultados:** ¿qué sale de ahí? | Revisión de cada tabla antes de entregarla |

**Se miran juntas.** Con un archivo abierto a todos, el peso cae en los datos. En una sala controlada, los datos pueden tener detalle porque lo demás protege.

El riesgo tiene dos partes, y el control puede bajar cualquiera:
:::anota
$$\n{1}{P(\text{alguien lo intenta})}\cdot\n{2}{P(\text{acierta si lo intenta})}$$
1 abajo | baja con personas y proyecto
2 arriba | baja con los datos
:::

## Un ejemplo resuelto
Una consultora inventada tiene una encuesta sobre violencia en 12 distritos. Le llegan tres pedidos.

| Quién pide | Qué recibe |
|:--|:--|
| Un periódico | Las tablas del informe, con las celdas chicas ocultas |
| Una universidad | Base con provincia y edad en grupos, con convenio firmado |
| El ministerio que la encargó | Base con distrito, en un servidor propio, sin descarga |

La probabilidad de que alguien busque a una persona baja con la firma, de 20 % a 1 %. Con distrito, la de acertar es de 30 %:
:::anota
$$\n{1}{0.01}\cdot\n{2}{0.30}=0.3\,\%$$
1 abajo | la busca
2 arriba | la encuentra
:::
Publicada en internet, esa misma base tendría un riesgo de 6 %. **El archivo es el mismo y lo que cambia es el acceso.** Estas probabilidades son un juicio del equipo, no una medición. Sirven para comparar opciones.

## Problemas
### Riesgo de un acceso
Se cree que 2 % de quienes reciben una base intentaría reconocer a alguien, y que acertaría 10 % de las veces. ¿Cuál es el riesgo?
:::respuesta 0.2 0.001 %
Correcto.
:::
:::si 12
Los porcentajes se multiplican: tienen que pasar las dos cosas.
:::
:::si 20
Falta pasar los porcentajes a proporciones antes de multiplicar.
:::
:::pista
$0.02\cdot0.10$.
:::
:::solución
$0.002$, que es 0.2 %.
:::
### Una estudiante y su tesis
Una estudiante pide la base con distrito y edad exacta para su tesis. Solo hará tablas por provincia. ¿Qué se le entrega?
:::opciones
- La base con provincia y edad en grupos :: Correcto. Alcanza para lo que va a hacer.
- La base completa, porque firmó un convenio :: El convenio no justifica entregar detalle que no usará.
- Nada, por precaución :: La gente contestó para que los datos sirvieran. Negarlos sin razón también es una falla.
:::
:::pista
¿Qué necesita para su análisis?
:::
:::solución
Se entrega lo mínimo que permite hacer el trabajo.
:::
### Resultados que salen de una sala
Un investigador trabajó en la sala segura y quiere llevarse un gráfico con un punto por persona. ¿Qué se revisa?
:::opciones
- Si algún punto señala a alguien, como el de ingreso más alto :: Correcto. Un gráfico de puntos muestra valores individuales.
- Nada, porque es un gráfico y no una tabla :: Los puntos se pueden medir con una regla.
- Solo que no tenga nombres :: Los nombres ya no están en la base.
:::
:::pista
¿Qué representa cada punto?
:::
:::solución
Se cambia por un gráfico de grupos o de áreas, o se quitan los puntos extremos y se avisa.
:::

## Cuándo no vale
- **El convenio es solo un papel.** Si nadie revisa, el control sobre personas y proyecto no existe.
- **La persona no autorizó compartir.** Ninguna sala segura lo arregla: [[datos-personales]].
- **Nadie borra al final.** Las copias en correos y memorias siguen ahí. El convenio pone una fecha y pide confirmarlo.

## En R
```r
intenta <- c(internet = 0.20, convenio = 0.01); acierta <- 0.30
round(100 * intenta * acierta, 1)              # 6 y 0.3 %
```

## Para el informe
"La base completa se conserva en el servidor de la entidad y se consulta sin descarga. Para uso externo hay una versión con provincia y edad en grupos, que se entrega con un convenio. Las tablas públicas no muestran celdas con menos de 5 casos."

## Dónde leerlo
El <a href="https://ukdataservice.ac.uk/help/secure-lab/what-is-the-five-safes-framework/" target="_blank" rel="noreferrer">UK Data Service</a> explica las cinco preguntas y cómo las aplica en su laboratorio. En inglés.
