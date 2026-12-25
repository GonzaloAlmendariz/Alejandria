---
en: proportional reasoning and its limits
simbolos: []
alias: [regla de tres, proporcionalidad, directamente proporcional, inversamente proporcional, proportional reasoning, illusion of linearity]
preguntas: ["Si 500 encuestas cuestan 40 000, ¿1000 cuestan el doble?", "¿Cuándo puedo usar la regla de tres?"]
respuesta: "Vale solo si al duplicar una cosa se duplica la otra, y si con cero de una hay cero de la otra. Muchos costos no son así."
formula: |
  $$\n{1}{10\,000}+\n{2}{60}\cdot1000=\n{3}{70\,000}$$
  1 abajo | fijo, se hagan las que se hagan
  2 arriba | por encuesta
  3 abajo | la regla de tres diría 80 000
  lee | diez mil más sesenta por mil son setenta mil.
figura: regla-de-tres
confunde:
  - [recta, "Una recta puede empezar en cualquier altura. La proporción es la recta que sale de cero."]
---
## La idea
La regla de tres se aprende tan bien que se usa donde no toca. Antes de aplicarla, dos preguntas:

1. **Si hay cero de una, ¿hay cero de la otra?** Con cero encuestas igual se paga el diseño y la programación. No es proporcional.
1. **Al duplicar una, ¿se duplica la otra?** Al duplicar el lado de un terreno, el área se cuadruplica. Tampoco.

| Si se duplica... | ...pasa esto | Por qué |
|:--|:--|:--|
| Los kilos de arroz | se duplica el pago | proporcional |
| Las encuestas | el costo sube menos del doble | hay un costo fijo |
| El lado de un cuadrado | el área es cuatro veces mayor | va al cuadrado |
| La muestra | el margen baja a 0.71, no a la mitad | va con la raíz |
| Los encuestadores | los días bajan a la mitad | va al revés |

:::anota
$$\n{1}{\frac yx}=\n{2}{\text{siempre igual}}$$
1 abajo | la división de cada par
2 abajo | la prueba de una proporción
:::

## Un ejemplo resuelto
Una empresa cobró 40 000 soles por 500 encuestas. ¿Cuánto por 1000?

- **Regla de tres:** 80 000.
- **Con la cotización a la vista:** 10 000 de diseño y análisis, y 60 por encuesta. Son 70 000.

| Encuestas | Costo | Por encuesta |
|--:|--:|--:|
| 100 | 16 000 | 160 |
| 500 | 40 000 | 80 |
| 1000 | 70 000 | 70 |

:::anota
$$\frac{\n{1}{40\,000}}{500}=\n{2}{80}$$
1 arriba | incluye la parte fija
2 abajo | no es lo que cuesta agregar una
:::
**El costo por encuesta cambia,** así que no hay proporción. Por eso un "precio por encuesta" de otro estudio no sirve para presupuestar uno de distinto tamaño.

## Problemas
### Presupuesto de un estudio mayor
Un estudio tiene 12 000 soles fijos y 60 por encuesta. Con 300 encuestas costó 30 000. ¿Cuánto cuesta con 600?
:::respuesta 48000 0 soles
Correcto.
:::
:::si 60000
Duplicaste también la parte fija.
:::
:::pista
Solo se duplica la parte por encuesta.
:::
:::solución
$12\,000+60\cdot600=48\,000$.
:::
### Semilla para un terreno
Un terreno cuadrado de 20 metros de lado necesita 8 kilos de semilla. ¿Cuántos necesita uno de 40 metros de lado?
:::respuesta 32 0 kilos
Correcto.
:::
:::si 16
Duplicaste el lado. La semilla va con el área.
:::
:::pista
Dibuja cuántos terrenos chicos caben en el grande.
:::
:::solución
Caben cuatro. $8\cdot4=32$.
:::
### Más encuestadores
Con 4 encuestadores el campo toma 10 días. ¿Cuánto toma con 8, si todos rinden igual?
:::opciones
- Unos 5 días :: Correcto. Uno sube y el otro baja: es una proporción inversa.
- Unos 20 días :: Esa es la regla de tres directa. Más gente no alarga el campo.
- Los mismos 10 días :: Solo si el campo dependiera de otra cosa, como un permiso.
:::
:::pista
¿Cuántos días de trabajo hay en total?
:::
:::solución
Son 40 días de trabajo. Entre 8 personas son 5. En la práctica algo más, por la supervisión y los traslados.
:::

## Cuándo no vale
- **La proporción puede valer solo en un tramo.** Un encuestador hace 6 encuestas al día, no 60 en diez días si la zona es chica.
- **Los porcentajes no se suman por regla de tres** si las bases son distintas: [[porcentajes-cadena]].
- **Un efecto de 10 soles por un bono de 100** no dice que uno de 1000 dé 100 soles.

## En R
```r
costo <- function(n) 10000 + 60 * n
n <- c(100, 500, 1000)
cbind(n, costo = costo(n), por_encuesta = costo(n) / n)    # 160 80 70
round(sqrt(1 / 2), 2)     # 0.71, el margen con el doble de muestra
```

## Para el informe
"El costo tiene una parte fija de 10 000 soles. Duplicar la muestra lo sube de 40 000 a 70 000 soles."

## Dónde leerlo
Un <a href="https://www.maths.tcd.ie/EMIS/proceedings/PME29/PME29RRPapers/PME29Vol4VanDoorenEtAl.pdf" target="_blank" rel="noreferrer">estudio de Van Dooren y otros</a> con alumnos de primaria: 72 de 93 usaron la regla de tres para pintar un techo cuadrado del doble de lado. En inglés.
