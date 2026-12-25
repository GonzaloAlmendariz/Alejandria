---
en: quality and cost based selection
simbolos: ["w", T, P, "m", S]
alias: [puntaje de una propuesta, puntaje técnico y económico, selección basada en calidad y costo, SBCC, evaluación de propuestas, licitación, concurso de consultoría, quality and cost based selection, QCBS]
preguntas: ["¿Bajo el precio o mejoro la propuesta técnica?", "¿Cómo se calcula el puntaje de una licitación?", "¿Cuánto más puedo cobrar si mi equipo es mejor?"]
respuesta: "Es un promedio con pesos entre la nota técnica y la nota del precio. La oferta más barata saca 100 en precio y las demás, en proporción inversa."
formula: |
  $$S=\n{1}{w\,T}+(1-w)\cdot\n{2}{100\,\frac{m}{P}}$$
  1 arriba | peso de lo técnico por su nota
  2 abajo | el precio más bajo entre el tuyo
  lee | el puntaje es el peso técnico por la nota técnica, más el resto del peso por cien veces el precio más bajo entre el precio propio.
figura: puntaje-propuesta
apuesta:
  p: "Tu propuesta es la mejor y la más cara. Se presenta otro postor, muy barato y con mala nota técnica. ¿A quién puede ayudar?"
  o: [A ti, Al segundo más barato, A nadie, porque va a perder]
  x: "Al bajar el precio mínimo, todas las notas de precio se encogen y también la ventaja que te sacaban por precio."
confunde:
  - [criterios-multiples, "**\"Con peso técnico de 80 %, el precio casi no importa.\"** Es falso. Importa cuánto se separan las notas. Si las técnicas van de 85 a 90 y las de precio de 60 a 100, decide el precio."]
  - [costo-encargo, "Allí se calcula cuánto cuesta hacer el trabajo. Aquí, cómo se compara ese precio con los demás. Bajar de ese costo para ganar es perder dinero."]
---
## Notación
Dos consultoras se presentan a un concurso. La entidad califica cada propuesta y mira el precio.
:::anota
$$\n{1}{E}=100\cdot\frac{\n{2}{m}}{\n{3}{P}}$$
1 arriba | nota del precio
2 arriba | el más bajo de todos los precios
3 abajo | el precio de esta oferta
:::

- $T$ | **La nota técnica,** de 0 a 100. |
- $P$ | **El precio ofrecido.** |
- $m$ | **El precio más bajo** entre las ofertas que siguen en carrera. |
- $E$ | **La nota del precio,** de 0 a 100. |
- $w$ | **El peso de lo técnico,** entre 0 y 1. El del precio es $1-w$. |
- $S$ | **El puntaje total.** Gana el mayor. |

## Definición y supuestos
El puntaje junta las dos notas con sus pesos:
:::anota
$$S=\n{1}{w}\,T+\n{2}{(1-w)}\,E$$
1 arriba | por ejemplo, 0.8
2 arriba | por ejemplo, 0.2
:::

1. Solo se abre el precio de quien pasó la nota técnica mínima.
1. La nota del precio es inversamente proporcional al precio. Es la regla más usada. Otras bases traen otra fórmula, y hay que leerla.
1. Los pesos y la fórmula se publican antes.
1. Los precios son comparables: mismo alcance y mismos impuestos.

## Teorema
### a. Cuánto vale un punto técnico
Un punto técnico más compensa perder
:::anota
$$\n{1}{\frac{w}{1-w}}\text{ puntos en la nota del precio}$$
1 arriba | con 80 y 20, son cuatro
:::
### b. Cuánto más se puede cobrar
Frente a la oferta más barata, con $d$ puntos técnicos de ventaja, se gana si el precio es menor que
:::anota
$$P<\frac{m}{1-\n{1}{\dfrac{w\,d}{100(1-w)}}}$$
1 abajo | la parte de la nota de precio que se puede perder
:::
### c. La ventaja entre dos ofertas
:::anota
$$S_A-S_B=w(T_A-T_B)-\n{1}{100(1-w)\,m}\Bigl(\n{2}{\frac1{P_B}-\frac1{P_A}}\Bigr)$$
1 abajo | depende del precio más bajo de todos
2 abajo | lo que cambia por el precio
:::
### d. Un tercero puede cambiar el orden
Si $A$ es mejor y más cara que $B$, un postor nuevo más barato que las dos siempre mejora a $A$ frente a $B$, aunque ese postor pierda.

## Demostración
**El plan.** Todo sale de restar dos puntajes. La parte técnica no depende de nadie más. La del precio lleva $m$ como factor común, y ahí entra lo que hagan los demás.

### 1. Cambio de un punto técnico por precio
El puntaje no cambia si lo que sube por un lado baja por el otro: $w\cdot1=(1-w)\cdot x$. Se despeja $x$:
:::anota
$$x=\frac{\n{1}{w}}{\n{2}{1-w}}$$
1 arriba | lo que se gana con un punto técnico
2 abajo | lo que pesa cada punto del precio
:::
**Queda probado (a).**
:::cuenta Pesos de 80 y 20
$0.8/0.2=4$ puntos de precio por cada punto técnico. Con 70 y 30, son 2.33.
:::
### 2. Precio máximo frente a la más barata
La más barata tiene nota de precio de 100. Para ganarle con $d$ puntos técnicos de ventaja, la nota de precio propia no puede bajar más de $d\cdot w/(1-w)$:
:::anota
$$100\frac mP>\n{1}{100}-\n{2}{\frac{w\,d}{1-w}}$$
1 arriba | la nota de la más barata
2 abajo | lo que se compensa con lo técnico
:::
Se divide entre 100 y se despeja $P$. **Queda probado (b).** Si lo de la derecha es negativo, se gana con cualquier precio.
:::cuenta Ocho puntos de ventaja
Con 80 y 20: $1-0.8\cdot8/(100\cdot0.2)=1-0.32=0.68$. Se puede cobrar hasta $1/0.68=1.47$ veces el precio de la otra.
:::
### 3. La resta de dos puntajes
Se escribe $S_A-S_B$ y se saca factor común:
:::anota
$$w(T_A-T_B)+(1-w)\cdot100\Bigl(\n{1}{\frac{m}{P_A}-\frac{m}{P_B}}\Bigr)$$
1 arriba | las dos llevan la misma $m$
:::
Al cambiar el orden de la resta sale un signo menos. **Queda probado (c).**
:::cuenta Dos ofertas
Con $w=0.7$, notas 90 y 82, y precios de 120 y 90 mil: $0.7\cdot8-30\cdot90\,(1/90-1/120)=5.6-7.5=-1.9$. Gana $B$.
:::
### 4. El tercero
Si $A$ es más cara, $1/P_B-1/P_A$ es positivo. Un postor más barato baja $m$ de $m$ a $m'$. La parte técnica no se mueve y lo que se resta es menor:
:::anota
$$100(1-w)\,\n{1}{m'}\Bigl(\frac1{P_B}-\frac1{P_A}\Bigr)<100(1-w)\,m\Bigl(\frac1{P_B}-\frac1{P_A}\Bigr)$$
1 arriba | el nuevo precio más bajo
:::
Entonces $S_A-S_B$ sube. **Queda probado (d).**
:::cuenta Entra una oferta de 60 mil
$5.6-30\cdot60\,(1/90-1/120)=5.6-5=0.6$. Ahora $A$ supera a $B$.
:::

## Un ejemplo resuelto
Concurso con pesos de 70 y 30. Precios en miles de soles, inventados.

| Oferta | Nota técnica | Precio | Sin C | Con C |
|:--|--:|--:|--:|--:|
| A | 90 | 120 | 85.5 | **78** |
| B | 82 | 90 | **87.4** | 77.4 |
| C | 65 | 60 | | 75.5 |

Sin C gana B, por 1.9 puntos. Con C gana A, por 0.6. C quedó última y aun así decidió quién ganaba. Con pesos de 80 y 20, A gana en los dos casos.

**Antes de presentarse** conviene hacer esta tabla con precios supuestos para los competidores y ver en qué rango de precio propio se gana.

## Problemas
### Puntaje de una oferta
Pesos de 80 y 20. Tu nota técnica es 85 y tu precio, 100 mil. La oferta más barata es de 80 mil. ¿Cuál es tu puntaje?
:::respuesta 84
Correcto.
:::
:::si 93
Esa cuenta divide tu precio entre el más bajo. Es al revés, y ninguna nota pasa de 100.
:::
:::si 81
Intercambiaste los pesos.
:::
:::si 88
Pusiste 100 en precio. Esa nota es de la oferta más barata.
:::
:::pista
La nota del precio es $100\cdot80/100$.
:::
:::solución
$0.8\cdot85+0.2\cdot80=68+16=84$.
:::
### Puntos de precio por punto técnico
Los pesos son 60 y 40. ¿Cuántos puntos de la nota de precio compensa cada punto técnico?
:::respuesta 1.5
Correcto. Con estos pesos, el precio manda mucho más que con 80 y 20.
:::
:::si 0.6667
Es la división al revés: cuántos puntos técnicos vale uno de precio.
:::
:::si 20
Restaste los pesos.
:::
:::pista
Peso técnico entre peso del precio.
:::
:::solución
$0.6/0.4=1.5$.
:::
### Precio máximo
Pesos de 80 y 20. Tienes 5 puntos técnicos más que la oferta más barata, que cobra 100 mil soles. ¿Hasta cuántos miles puedes cobrar sin perder contra ella?
:::respuesta 125
Correcto.
:::
:::si 120
Sumaste 20 puntos al precio. La nota baja 20 puntos, y para eso el precio sube 25 %.
:::
:::si 105
Un punto técnico vale cuatro de precio, no uno.
:::
:::pista
Puedes bajar $5\cdot4=20$ puntos en la nota del precio. ¿Qué precio da una nota de 80?
:::
:::solución
$100\cdot100/P=80$, y $P=125$ mil soles.
:::
### Un postor muy barato
Eres la oferta mejor calificada y la más cara. Aparece un postor con precio muy bajo que no llega a la nota técnica mínima. ¿Qué cambia?
:::opciones
- Nada, porque su precio no se abre :: Correcto. Solo cuentan las ofertas que pasaron la nota mínima.
- Te ayuda, porque baja el precio mínimo :: Eso pasaría si hubiera pasado la nota técnica.
- Te perjudica, porque eres el más caro :: Que haya alguien más barato no empeora tu posición frente a los demás. En todo caso la mejora.
:::
:::pista
¿Entra su precio en la cuenta de $m$?
:::
:::solución
La primera. Por eso conviene leer cuál es la nota mínima y quiénes suelen pasarla.
:::
### Una fórmula que no premia lo bajo
Explica qué problema traería calificar el precio con la distancia al **promedio** de las ofertas y no con el más bajo.
:::pista
¿Qué harías si supieras que gana quien queda cerca del promedio?
:::
:::solución
La mejor estrategia sería adivinar lo que cobrarán los demás, no ofrecer lo que cuesta el trabajo. También invita a presentar varias ofertas para mover el promedio. La fórmula del más bajo tiene su propio problema: un solo postor puede cambiar el orden de los otros.
:::

## Cuándo no vale
- **Cada entidad tiene su regla.** Las bases pueden usar otra fórmula, un presupuesto fijo o elegir solo por calidad. En el Perú la contratación pública cambió con la Ley 32069 y su reglamento de 2025: se leen las bases vigentes, no esta ficha.
- **La nota técnica también tiene error.** Dos evaluadores pueden separarse 5 puntos: ve [[kappa|acuerdo entre codificadores]].
- **Ganar por precio puede salir caro** si no alcanza para hacer el trabajo.
- **Acordar precios con otro postor es ilegal.** Usar estas cuentas para decidir tu propia oferta no lo es.

## En R
```r
puntaje <- function(tec, precio, w) w * tec + (1 - w) * 100 * min(precio) / precio
puntaje(c(A = 90, B = 82), c(120, 90), w = 0.7)
puntaje(c(A = 90, B = 82, C = 65), c(120, 90, 60), w = 0.7)
```

## Para el informe
:::anota
"Con {1:pesos de 80 y 20}, los 8 puntos técnicos de ventaja permiten ofrecer {2:hasta 1.47 veces el precio más bajo} esperado. Se propone un precio de 1.25 veces, {3:que cubre el costo del equipo}."
1 arriba | los de las bases
2 abajo | el límite, no la meta
3 arriba | la otra condición
:::

## Dónde leerlo
- Banco Mundial, 2014, <a href="https://documents1.worldbank.org/curated/en/796061468126898713/pdf/956640PUB0Box3010Revised0July102014.pdf" target="_blank" rel="noreferrer">Guía para seleccionar consultores</a>, en inglés. Los párrafos 2.17 a 2.26 traen los rangos de cada criterio, la nota mínima y un peso usual de 20 para el precio. Hay reglas más nuevas: esta sirve para entender la fórmula.

## Explícalo sin mirar
1. Qué nota de precio saca quien cobra el doble que el más barato.
1. Por qué un peso técnico de 80 % no asegura que gane el mejor técnicamente.
1. Cómo un postor que pierde puede decidir quién gana.
1. Qué dos límites tiene tu precio.
