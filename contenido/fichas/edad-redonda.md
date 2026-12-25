---
en: age heaping, digit preference, Whipple's index
simbolos: []
alias: [índice de Whipple, preferencia por edades redondas, edades terminadas en 0 y 5, redondeo de la edad, calidad de la edad, age heaping, whipple]
preguntas: ["¿Por qué hay tanta gente de 40 y tan poca de 41?", "¿Cómo sé si las edades de mi base están bien?"]
respuesta: "Es la costumbre de decir 40 cuando se tiene 39 o 41. El índice de Whipple mide cuánto pasa: 100 es nada y 500 es todo el mundo."
formula: |
  $$W=\frac{\n{1}{c}}{\n{2}{t}}\cdot\n{3}{500}$$
  1 arriba | edades que terminan en 0 o 5
  2 abajo | todas, de 23 a 62 años
  3 arriba | para que lo normal sea 100
  lee | el índice es la parte de edades que terminan en cero o cinco, por quinientos.
figura: edad-redonda
apuesta:
  p: "De 4000 personas entre 23 y 62 años, 1200 dicen una edad que termina en 0 o en 5. ¿Cuántas se esperaban?"
  o: ["Unas 800", "Unas 400", "Unas 1200"]
  x: "Dos de cada diez cifras finales son 0 o 5: una quinta parte de 4000."
confunde:
  - [puntos-encimados, "**\"Hay un montón de gente de 30, 40 y 50: es cómo nació la población.\"** Es falso cuando el salto se repite cada cinco años. En la otra ficha los puntos coinciden al dibujar. Aquí coinciden porque alguien redondeó."]
---
## Notación
Una encuesta anotó la edad de todos los adultos del hogar. Son datos inventados.

- $t$ | **Personas de 23 a 62 años.** | $4000$
- $c$ | **De ellas, con edad terminada en 0 o en 5:** 25, 30, 35 y así hasta 60. | $1200$
- $W$ | **Índice de Whipple.** | $150$
- $h$ | **Parte de la gente que redondea.** | $12.5\,\%$

## Definición y supuestos
Las 40 edades de 23 a 62 se parten en **ocho grupos de cinco:** de 23 a 27, de 28 a 32, y así hasta 58 a 62. En cada grupo, la edad del medio es la que termina en 0 o en 5.

Se supone una de estas dos cosas:
1. **Para saber qué es normal:** dentro de cada grupo, el número de personas sube o baja en línea recta.
1. **Para contar a quienes redondean:** quien redondea dice siempre una edad terminada en 0 o en 5, y los demás dicen la suya.

## Teorema
### a. Sin redondeo da 100
Si en cada grupo la cantidad de gente va en línea recta,
$$W=100$$
### b. Con redondeo sube
Si una parte $h$ redondea,
$$W=100+400\,h$$

## Demostración
**El plan.** Primero se mira un solo grupo de cinco edades. Después se juntan los ocho. Al final se agrega a los que redondean.

### 1. En un grupo, el del medio es el promedio
Llama $m$ a la gente de la edad del medio y $d$ a lo que baja cada año. Las cinco edades tienen $m+2d$, $m+d$, $m$, $m-d$ y $m-2d$.
:::usa centro ficha
Lo que sobra a un lado del centro falta al otro, y se cancela.
:::
:::cuenta Un grupo que baja de 2 en 2
$104+102+100+98+96=500$. El del medio, 100, es la quinta parte.
:::
### 2. Los ocho grupos juntos
En cada grupo, el medio es $\frac15$ del total. Sumados los ocho, $c=\frac t5$, y
:::anota
$$W=\frac{\n{1}{t/5}}{t}\cdot500=100$$
1 arriba | un quinto de la gente
:::
**Queda probado (a).** Por eso se empieza en 23 y no en 20: así cada edad redonda queda al centro de su grupo.
:::cuenta En la encuesta
$4000/5=800$ personas, y $\frac{800}{4000}\cdot500=100$.
:::
### 3. Entran los que redondean
Los que redondean son $h\,t$ y todos caen en 0 o 5. De los demás, $(1-h)\,t$, cae la quinta parte:
$$\frac ct=h+\frac{1-h}5=\frac{1+4h}5$$
:::cuenta Si redondea uno de cada ocho
$\frac{1+4\cdot0.125}{5}=\frac{1.5}{5}=0.30$. Son 1200 de 4000.
:::
### 4. Por 500
$$W=100\,(1+4h)=100+400\,h$$
**Queda probado (b).**
:::cuenta En la encuesta
$100+400\cdot0.125=150$.
:::

## Un ejemplo resuelto
:::anota
$$W=\frac{\n{1}{1200}}{\n{2}{4000}}\cdot500=150\qquad \n{3}{\frac{150-100}{400}}=12.5\,\%$$
1 arriba | terminan en 0 o 5
2 abajo | de 23 a 62 años
3 arriba | la parte que redondea
:::
**Una de cada ocho edades está redondeada.** Naciones Unidas llamaba a eso datos toscos:

| Índice | Edades |
|---|---|
| Menos de 105 | Muy exactas |
| De 105 a 109.9 | Bastante exactas |
| De 110 a 124.9 | Aproximadas |
| De 125 a 174.9 | Toscas |
| 175 o más | Muy toscas |

**Dónde duele.** En los cortes: "mayores de 60 años", "de 15 a 49". Alguien de 58 que dice 60 entra a un programa que no le toca, y uno de 61 no cambia nada.

**Cómo se evita.** Se pide la fecha de nacimiento y la edad, y se comparan. Se mira el DNI. Se le pregunta a la persona y no a quien contesta por ella.

## Problemas
### Índice de una provincia
De 3000 personas de 23 a 62 años, 750 dicen una edad terminada en 0 o en 5. ¿Cuál es el índice?
:::respuesta 125
Correcto.
:::
:::si 25
Ese es el porcentaje. Falta comparar con el 20 % normal.
:::
:::si 250
Multiplicaste por 1000. Con 500, lo normal da 100.
:::
:::pista
$750/3000\cdot500$.
:::
:::solución
$$\frac{750}{3000}\cdot500=125$$
:::
### Parte que redondea
En una encuesta el índice es 180. ¿Qué porcentaje de la gente redondea, según el modelo?
:::respuesta 20
Correcto.
:::
:::si 80
Restaste 100. Falta dividir entre 400 y pasar a porcentaje.
:::
:::si 36
Dividiste 180 entre 500. Esa es la parte que termina en 0 o 5, y algunas son edades verdaderas.
:::
:::pista
$(180-100)/400$.
:::
:::solución
$$\frac{80}{400}=20\,\%$$
:::
### Edades esperadas
De 6000 personas entre 23 y 62 años, ¿cuántas dirían una edad terminada en 0 o 5 si nadie redondea?
:::respuesta 1200
Correcto.
:::
:::si 600
Esas son las de una sola cifra final. Son dos: 0 y 5.
:::
:::si 3000
Eso sería la mitad.
:::
:::pista
Un quinto de 6000.
:::
:::solución
$$\frac{6000}5=1200$$
:::
### Índice de 100
Una empresa de campo entrega una base con un índice de 100 exacto. ¿Se puede confiar en las edades?
:::opciones
- No del todo: el índice solo ve el redondeo a 0 y 5 :: Correcto. Puede haber edades corridas para saltarse un módulo, o inventadas con cuidado.
- Sí, 100 es el valor perfecto :: Es perfecto en una sola cosa.
- No, porque siempre tiene que haber redondeo :: Donde todos saben su fecha de nacimiento, da cerca de 100.
:::
:::pista
¿Qué errores no cambian la última cifra?
:::
:::solución
La primera. Se revisan también [[nacimientos-corridos|los nacimientos corridos]] y la cantidad de personas justo antes y después de cada corte.
:::

## Cuándo no vale
- **Edad calculada desde el año de nacimiento.** Si se redondea el año, los montones caen en otras cifras y el índice no los ve.
- **Muestras chicas.** Con 200 personas, el índice se mueve de 72 a 128 por azar.
- **Otras cifras preferidas.** Hay lugares donde se evita el 13 o se prefiere el 2 y el 8. Se mira el gráfico edad por edad.
- **Niños.** Ahí se redondea a años cumplidos o a 6, 12 y 24 meses.

## En R
```r
whipple <- function(edad) {
  e <- edad[edad >= 23 & edad <= 62]
  500 * mean(e %% 5 == 0)
}
edad <- c(rep(23:62, 87), sample(seq(25, 60, 5), 500, replace = TRUE))
length(edad); round(whipple(edad))              # 3980 150
round(100 + c(-2, 2) * 500 * sqrt(0.2 * 0.8 / 200))   # 72 128
```

## Para el informe
:::anota
"El índice de Whipple fue de {1:150, que corresponde a edades toscas}. {2:Equivale a que una de cada ocho personas redondeó}. {3:Los resultados se dan por grupos de diez años, y no por edad simple}."
1 arriba | la calidad
2 abajo | qué quiere decir
3 abajo | qué se hizo con eso
:::

## Dónde leerlo
- <a href="https://unstats.un.org/unsd/demographic/products/dyb/DYBcensus/V1_Notes1c.pdf" target="_blank" rel="noreferrer">Naciones Unidas, notas del Anuario Demográfico</a>, abierto, en inglés. La cuenta de 23 a 62 años y las cinco categorías.
- <a href="https://dhsprogram.com/pubs/pdf/MR19/MR19.pdf" target="_blank" rel="noreferrer">Programa DHS, calidad de las edades y fechas, 2000 a 2015</a>, abierto, en inglés. Otro índice, que mira las diez cifras finales.

## Explícalo sin mirar
1. Por qué lo normal es que un quinto de las edades termine en 0 o 5.
1. Por qué se cuenta desde 23 años y no desde 20.
1. Qué quiere decir un índice de 200.
1. Qué errores no ve este índice.
:::modelo Por qué se cuenta desde 23 años y no desde 20.
Así cada edad redonda queda en el medio de un grupo de cinco.
- De 23 a 27, el medio es 25. De 28 a 32, es 30.
- La población baja con la edad, y lo que sobra a un lado del medio falta al otro.
- Por eso el medio es justo la quinta parte del grupo.
falta | Qué pasaría empezando en 20: cada edad redonda sería la más joven de su grupo, con más gente, y el índice pasaría de 100 sin que nadie redondee.
:::
