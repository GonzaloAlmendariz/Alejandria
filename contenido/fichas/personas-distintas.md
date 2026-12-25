---
en: unique visitors, visits versus visitors
simbolos: []
alias: [visitantes distintos, personas distintas, usuarios únicos, visitas y visitantes, beneficiarios repetidos, doble conteo, unique visitors]
preguntas: ["Hubo 9000 visitas. ¿Cuánta gente fue?", "¿Cómo cuento beneficiarios sin repetirlos?"]
respuesta: "Es cuánta gente hay detrás de un número de visitas. A una muestra de visitas se le pregunta cuántas veces fue cada persona, y se promedia uno entre esas veces."
formula: |
  $$N=\n{1}{V}\cdot\n{2}{h}$$
  1 abajo | visitas del periodo
  2 arriba | promedio de uno entre las veces de cada uno
  lee | las personas son las visitas por el promedio de uno entre las veces que fue cada una.
figura: personas-distintas
apuesta:
  p: "A una biblioteca van 100 personas una vez al mes y 100 personas nueve veces. Se encuesta en la puerta. ¿Qué parte de los encuestados es de las que van nueve veces?"
  o: ["Nueve de cada diez", "La mitad", "Dos de cada tres"]
  x: "De las 1000 visitas, 900 son suyas."
confunde:
  - [puntos, "**\"Hubo 9000 visitas, así que atendimos a 9000 personas.\"** Es falso si alguien volvió. En la otra ficha se corrige un porcentaje con las veces que va cada quien. Aquí se cuenta cuánta gente hay."]
  - [estadia-visitantes, "Allí se divide entre los días que dura una estadía. Aquí, entre las veces que alguien volvió."]
---
## Notación
Una biblioteca tiene un contador en la puerta. Son datos inventados.

- $V$ | **Visitas** del mes, según el contador. | $1000$
- $N$ | **Personas distintas.** Lo que se busca. | $200$
- $f$ | **Veces que fue** una persona en el mes. | $1$ o $9$
- $h$ | **Promedio de $1/f$** entre los encuestados. | $0.2$
- $\mu,\;\sigma^2$ | **Promedio y varianza de $f$** entre las personas. | $5$ y $16$

## Definición y supuestos
1. Cada visita tiene la misma probabilidad de salir en la muestra.
1. La persona recuerda bien cuántas veces fue **en ese mismo periodo.**

## Teorema
### a. Visitas a personas
El promedio de $1/f$ entre las visitas es
$$\frac{N}{V}$$
### b. El promedio directo engaña
El promedio de $f$ entre los encuestados no es $\mu$. Es
$$\mu+\frac{\sigma^2}{\mu}$$
Por eso dividir las visitas entre ese promedio da menos personas de las que hay.

## Demostración
**El plan.** Se hace una lista con una fila por visita y se suma la columna $1/f$. Cada persona aporta siempre 1, vaya las veces que vaya.

### 1. Lo que aporta cada persona
Quien fue $f$ veces ocupa $f$ filas, y en cada una dice $1/f$:
:::anota
$$\n{1}{f}\cdot\n{2}{\frac1f}=1$$
1 arriba | filas de esa persona
2 abajo | lo que anota en cada una
:::
:::cuenta En la biblioteca
Quien fue nueve veces suma $9\cdot\frac19=1$. Quien fue una, $1\cdot1=1$.
:::
### 2. Toda la lista
La suma de la columna es el número de personas, y las filas son $V$. El promedio es $N/V$. **Queda probado (a).**
:::cuenta En la biblioteca
$100\cdot1+900\cdot\frac19=200$ personas. El promedio es $200/1000=0.2$, y $1000\cdot0.2=200$.
:::
### 3. El promedio directo
Ahora se suma la columna $f$. Cada persona aporta $f$ filas de valor $f$, o sea $f^2$:
:::anota
$$\frac{\n{1}{\sum f^2}}{\n{2}{\sum f}}=\frac{\mu^2+\sigma^2}{\mu}=\mu+\frac{\sigma^2}\mu$$
1 arriba | la suma de la columna
2 abajo | todas las visitas
:::
**Queda probado (b).**
:::usa varianzas ficha
El promedio de los cuadrados es el cuadrado del promedio más la varianza.
:::
:::cuenta En la biblioteca
$5+\frac{16}5=8.2$ veces. Con ese número saldrían $1000/8.2=122$ personas, y son 200.
:::

## Un ejemplo resuelto
Un centro juvenil registró 6000 visitas en el trimestre. En la puerta se encuestó a 200 jóvenes, elegidos uno de cada treinta:

| Veces en el trimestre | Encuestados | Suma de $1/f$ |
|---|--:|--:|
| 1 | 40 | 40 |
| 2 | 40 | 20 |
| 5 | 60 | 12 |
| 10 | 60 | 6 |

:::anota
$$6000\cdot\frac{\n{1}{78}}{\n{2}{200}}=2340$$
1 arriba | la suma de la última columna
2 abajo | los encuestados
:::
**Son 2340 jóvenes.** El promedio directo de veces es 5.1 y daría 1176, la mitad.

**Casi toda la cuenta depende de los que fueron una vez.** Aportan 40 de los 78. Con pocos encuestados de ese tipo, la cifra salta. Se da con su [[error-estandar|margen]].

**Un caso real.** El parque Denali, en Alaska, estimó 451 702 visitas a su entrada norte en la temporada de 2011. Con 1.25 visitas por persona, publicó unos 361 000 visitantes.

## Problemas
### Visitas a una feria
Una feria de tres días registró 8000 entradas. Entre los encuestados, el promedio de $1/f$ es 0.75. ¿Cuántas personas distintas fueron?
:::respuesta 6000
Correcto.
:::
:::si 8000
Esas son las entradas. Hay gente que volvió otro día.
:::
:::si 10667
Dividiste. No puede haber más personas que entradas.
:::
:::pista
$8000\cdot0.75$.
:::
:::solución
$$8000\cdot0.75=6000$$
:::
### Suma de uno entre las veces
De 10 encuestados en la puerta, 5 fueron una vez y 5, cinco veces. ¿Cuánto vale el promedio de $1/f$?
:::respuesta 0.6
Correcto.
:::
:::si 0.33
Invertiste el promedio de veces, que es 3. Primero se invierte cada una y luego se promedia.
:::
:::si 3
Ese es el promedio de veces.
:::
:::pista
$(5\cdot1+5\cdot0.2)/10$.
:::
:::solución
$$\frac{5+1}{10}=0.6$$
:::
### Promedio que se ve en la puerta
En un gimnasio municipal, la gente va en promedio 4 veces al mes, con varianza 12. ¿Qué promedio sale si se encuesta en la puerta?
:::respuesta 7
Correcto. Quienes van mucho se encuentran más.
:::
:::si 4
Ese es el de las personas. En la puerta se encuentran visitas.
:::
:::si 16
Sumaste la varianza sin dividirla entre el promedio.
:::
:::pista
$4+12/4$.
:::
:::solución
$$4+\frac{12}4=7$$
:::
### Informe de un programa
Un programa atendió en 12 talleres a 30 personas por taller y reporta "360 beneficiarios". ¿Qué se le pide?
:::opciones
- La lista de asistencia con un código por persona, para contar a cada una una vez :: Correcto. Con lista no hace falta estimar. Podrían ser 360 o podrían ser 30.
- Nada: 12 por 30 son 360 :: Son 360 asistencias. Quien fue a los doce talleres está contado doce veces.
- Dividir entre 2 por si acaso :: Es una cifra inventada.
:::
:::pista
¿Cuántas veces está contada quien fue a todos?
:::
:::solución
La primera. Si no hay lista, se encuesta y se usa la cuenta de esta ficha.
:::

## Cuándo no vale
- **Periodos distintos.** Si las visitas son de un año, las veces se preguntan de un año. "¿Cuántas veces vino este mes?" no sirve.
- **Los que recién empiezan el periodo.** En mayo nadie sabe cuántas veces irá en el año. Se pregunta por los doce meses anteriores, y es una aproximación.
- **Entradas y salidas.** Quien sale a comer y vuelve cuenta dos veces en el contador. Eso se decide antes.
- **Memoria.** Quien va mucho redondea. "Unas veinte" pesa poco en la cuenta, así que ahí el error importa menos.

## En R
```r
f <- c(rep(1, 40), rep(2, 40), rep(5, 60), rep(10, 60))
6000 * mean(1 / f)                          # 2340
round(c(mean(f), 6000 / mean(f)), 1)        # 5.1 1176.5
set.seed(1); r <- replicate(2000, mean(1 / sample(f, replace = TRUE)))
round(6000 * quantile(r, c(.025, .975)), -2)   # remuestreo: 2100 a 2600
```

## Para el informe
:::anota
"El centro tuvo {1:6000 visitas en el trimestre, de unos 2300 jóvenes distintos} {2:(entre 2100 y 2600)}. {3:La segunda cifra sale de preguntar en la puerta a 200 jóvenes cuántas veces habían ido}."
1 arriba | las dos cifras juntas
2 abajo | la segunda es una estimación
3 abajo | de dónde sale
:::

## Dónde leerlo
- <a href="https://www.nps.gov/articles/denali-visitor-estimation.htm" target="_blank" rel="noreferrer">Parque Denali, cómo estima sus visitas</a>, abierto, en inglés. De pasajeros de bus a visitas, y de visitas a personas.
- <a href="https://pubs.usgs.gov/publication/sir20255022/full" target="_blank" rel="noreferrer">Servicio Geológico de Estados Unidos, conteo de visitas</a>, abierto, en inglés. Varias agencias, y cada una con su manera de contar "una visita".

## Explícalo sin mirar
1. Qué diferencia hay entre visitas y personas.
1. Por qué cada persona suma 1 al promediar uno entre sus veces.
1. Por qué el promedio de veces de los encuestados sale alto.
1. Qué se le pregunta a cada encuestado, y de qué periodo.
:::modelo Por qué cada persona suma 1 al promediar uno entre sus veces.
Quien fue nueve veces aparece en nueve visitas.
- En cada una anota un noveno.
- Nueve novenos son 1.
- Quien fue una vez anota 1, una sola vez.
falta | Que la suma de toda la lista es el número de personas.
:::
