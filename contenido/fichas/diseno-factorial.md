---
en: factorial design, cross-cutting treatments
simbolos: ["β_1", "β_2", "β_12", "σ", "N"]
alias: [diseño factorial, experimento factorial, dos por dos, 2x2, tratamientos cruzados, interacción entre programas, componentes de un programa, factorial design, cross-cutting design]
preguntas: ["¿Puedo probar dos cambios en un solo experimento?", "¿Los dos componentes juntos sirven más que por separado?", "¿Qué parte del programa hace efecto?"]
respuesta: "Es un sorteo de dos cambios a la vez: nada, uno, el otro o los dos. Toda la gente sirve para estimar el efecto promedio de cada cambio."
formula: |
  $$\text{promedio}=\n{1}{\beta_1}+\frac{\n{2}{\beta_{12}}}{2}$$
  1 abajo | el efecto del cambio solo
  2 arriba | lo extra cuando van los dos juntos
  lee | el efecto promedio de un cambio es su efecto solo, más la mitad de lo extra que aporta cuando va con el otro.
figura: diseno-factorial
apuesta:
  p: "Tienes 1200 personas y dos ideas: un mensaje y un pasaje. Haces un solo sorteo con cuatro grupos de 300. ¿Con cuánta gente estimas el efecto promedio del mensaje?"
  o: ["Con las 1200", "Con 600", "Con 300"]
  x: "Se comparan los dos grupos con mensaje, 600 personas, contra los dos sin mensaje, otras 600."
confunde:
  - [interaccion, "**\"Si el efecto conjunto no sale significativo, los dos cambios no se influyen.\"** Es falso. Para ver esa influencia hace falta mucha más gente que para ver cada cambio. La otra ficha la trata dentro de una regresión; esta, cómo se diseña el sorteo."]
  - [varias-versiones, "Allí cada persona recibe una sola versión. Aquí un grupo recibe los dos cambios a la vez."]
---
## Notación
Un servicio quiere subir la asistencia a sus citas. Tiene dos ideas: enviar un mensaje y pagar el pasaje. Se sortean cuatro grupos.
:::anota
$$Y=\n{1}{\mu}+\n{2}{\beta_1}M+\beta_2P+\n{3}{\beta_{12}}MP+\varepsilon$$
1 arriba | la asistencia sin nada
2 abajo | lo que agrega el mensaje solo
3 arriba | lo extra si van los dos
:::

- $M$ | **Mensaje:** 1 si lo recibió, 0 si no. |
- $P$ | **Pasaje:** 1 si lo recibió, 0 si no. |
- $\beta_2$ | **Lo que agrega el pasaje solo.** |
- $\beta_{12}$ | **La interacción.** Positiva si juntos rinden más que la suma; negativa si uno reemplaza al otro. |
- $\varepsilon$ | **Lo que varía de una persona a otra.** Su desviación estándar es $\sigma$. |
- $N$ | **El total de personas,** un cuarto en cada grupo. |

## Definición y supuestos
Hay dos preguntas distintas sobre el mensaje:

- **Efecto solo:** qué logra si no hay pasaje. Es $\beta_1$.
- **Efecto promedio:** qué logra en promedio, con pasaje la mitad de las veces.

:::anota
$$\frac{\n{1}{(\bar Y_{M}-\bar Y_{0})}+\n{2}{(\bar Y_{MP}-\bar Y_{P})}}2$$
1 arriba | el mensaje, sin pasaje
2 arriba | el mensaje, con pasaje
:::

1. Los cuatro grupos se sortean, con el mismo número de personas.
1. Cada persona responde por separado y varía lo mismo en los cuatro grupos.
1. Se decide antes cuál de las dos preguntas interesa.

## Teorema
### a. Qué estima la comparación promedio
:::anota
$$E[\text{promedio}]=\beta_1+\n{1}{\tfrac12\beta_{12}}$$
1 arriba | la mitad de la gente también tiene pasaje
:::
### b. Dos experimentos al precio de uno
:::anota
$$\operatorname{Var}(\text{promedio})=\n{1}{\frac{4\sigma^2}{N}}$$
1 arriba | la misma que si las $N$ fueran para un solo cambio
:::
### c. La interacción cuesta cuatro veces más
:::anota
$$\operatorname{Var}(\hat\beta_{12})=\n{1}{\frac{16\sigma^2}{N}}$$
1 arriba | el error es el doble
:::
### d. Si interesa cada cambio solo
Con la misma gente, quitar el grupo que recibe los dos baja la varianza de $\hat\beta_1$ de $8\sigma^2/N$ a $6\sigma^2/N$.

## Demostración
**El plan.** Cada cantidad es una suma o resta de promedios de grupos. La esperanza sale de poner los valores del modelo. La varianza, de sumar una por grupo.

### 1. Los valores esperados
Sin mensaje ni pasaje se espera $\mu$; con mensaje, $\mu+\beta_1$; con pasaje, $\mu+\beta_2$; con los dos, $\mu+\beta_1+\beta_2+\beta_{12}$. Las dos restas dan
:::anota
$$\n{1}{\beta_1}\qquad\text{y}\qquad\n{2}{\beta_1+\beta_{12}}$$
1 arriba | sin pasaje
2 arriba | con pasaje
:::
Su promedio es $\beta_1+\beta_{12}/2$. **Queda probado (a).**
:::cuenta Asistencia de 40, 46, 48 y 60 %
Sin pasaje, el mensaje suma $46-40=6$. Con pasaje, $60-48=12$. El promedio es $9$. La interacción es $12-6=6$, y $6+6/2=9$.
:::
### 2. La varianza del promedio
Cada grupo tiene $N/4$ personas y la varianza de su promedio es $4\sigma^2/N$. En el efecto promedio, los cuatro entran multiplicados por $\pm\tfrac12$:
:::anota
$$\n{1}{4}\cdot\n{2}{\frac14}\cdot\n{3}{\frac{4\sigma^2}{N}}=\frac{4\sigma^2}{N}$$
1 arriba | cuatro grupos
2 abajo | un medio al cuadrado
3 arriba | varianza de cada promedio
:::
Un experimento de un solo cambio, con dos mitades, da $\frac{\sigma^2}{N/2}+\frac{\sigma^2}{N/2}=\frac{4\sigma^2}{N}$. Es la misma. **Queda probado (b).**
:::cuenta Con 1200 personas y $\sigma=0.5$
$\sqrt{4\cdot0.25/1200}=0.029$, unos 2.9 puntos porcentuales. Sirve para el mensaje y también para el pasaje.
:::
### 3. La varianza de la interacción
La interacción es $\bar Y_{MP}-\bar Y_M-\bar Y_P+\bar Y_0$. Los cuatro promedios entran completos:
:::anota
$$\n{1}{4}\cdot\frac{4\sigma^2}{N}=\frac{16\sigma^2}{N}$$
1 arriba | cuatro grupos, sin dividir entre dos
:::
**Queda probado (c).**
:::cuenta Los mismos 1200
$\sqrt{16\cdot0.25/1200}=0.058$: el doble. Para verla con el error del efecto promedio harían falta 4800 personas.
:::
### 4. Con tres grupos
$\hat\beta_1$ compara dos grupos: el de mensaje solo y el de nada. Con cuatro grupos cada uno tiene $N/4$; con tres, $N/3$:
:::anota
$$\n{1}{2\cdot\frac{4\sigma^2}{N}}=\frac{8\sigma^2}N\qquad\n{2}{2\cdot\frac{3\sigma^2}{N}}=\frac{6\sigma^2}N$$
1 arriba | con cuatro grupos
2 abajo | sin el grupo que recibe los dos
:::
**Queda probado (d).**
:::cuenta El error, con 1200
Baja de $\sqrt{8\cdot0.25/1200}=0.041$ a $\sqrt{6\cdot0.25/1200}=0.035$.
:::

## Un ejemplo resuelto
Asistencia a la cita, con 300 personas por grupo. Datos inventados.

| | Sin pasaje | Con pasaje | Diferencia |
|:--|--:|--:|--:|
| Sin mensaje | 40 % | 48 % | 8 |
| Con mensaje | 46 % | 60 % | 14 |
| **Diferencia** | 6 | 12 | |

- **Mensaje, en promedio:** 9 puntos, con error de 2.9.
- **Pasaje, en promedio:** 11 puntos, con error de 2.9.
- **Interacción:** 6 puntos, con error de 5.8. Los datos no permiten decir si juntos se refuerzan.

Lo que no se puede escribir es "el mensaje sube la asistencia 9 puntos" sin decir más. Si el servicio va a enviar el mensaje **sin** pagar pasajes, lo que le interesa son los 6 puntos, y su error es de 4.1.

**Es un error frecuente en artículos publicados.** Una revisión de 27 experimentos de este tipo, en cinco revistas de economía, encontró que 19 dejaron la interacción fuera del análisis principal. Al rehacer 15 de ellos con la interacción, 29 de 55 resultados dejaron de ser significativos.

## Problemas
### Efecto promedio
Asistencia: sin nada, 50 %; solo A, 54 %; solo B, 60 %; los dos, 70 %. ¿Cuál es el efecto promedio de A, en puntos?
:::respuesta 7
Correcto: 4 puntos sin B y 10 puntos con B.
:::
:::si 4
Es el efecto de A cuando no hay B.
:::
:::si 10
Es el efecto de A cuando también hay B.
:::
:::si 20
Es el efecto de recibir los dos, comparado con no recibir nada.
:::
:::pista
Hay dos comparaciones: 54 contra 50, y 70 contra 60.
:::
:::solución
$(4+10)/2=7$.
:::
### La interacción
Asiste el 50 % sin nada, el 54 % con A, el 60 % con B y el 70 % con los dos. ¿Cuántos puntos agrega juntarlos, más allá de lo que suma cada uno por separado?
:::respuesta 6
Correcto. Juntos rinden 6 puntos más que la suma de cada uno.
:::
:::si 20
Es el efecto conjunto. Falta restar lo que cada uno logra solo.
:::
:::si 10
Restaste solo el efecto de B.
:::
:::pista
Si no se influyeran, los dos juntos sumarían $4+10=14$ puntos.
:::
:::solución
$70-54-60+50=6$.
:::
### Gente para ver la interacción
Con 800 personas en cuatro grupos se detecta un efecto promedio de 5 puntos. ¿Cuántas hacen falta para detectar una **interacción** de 5 puntos?
:::respuesta 3200 personas
Correcto. El error es el doble, y para bajarlo a la mitad hace falta el cuádruple.
:::
:::si 1600 raiz-del-tamano
El doble de gente baja el error a 0.71, no a la mitad.
:::
:::pista
La varianza de la interacción es cuatro veces la del efecto promedio.
:::
:::solución
$4\cdot800=3200$.
:::
### Quién recibe los dos
Un ministerio elegirá **uno** de dos componentes. No tiene dinero para dar ambos. ¿Cómo reparte a la gente?
:::opciones
- En tres grupos: nada, solo A, solo B :: Correcto. Nadie recibirá los dos, y ese grupo gastaría gente en una pregunta que no se hizo.
- En cuatro grupos, porque así cada persona sirve dos veces :: Sirve dos veces para el efecto promedio, que mezcla con y sin el otro. Al ministerio le interesa cada uno solo.
- En dos grupos: nada y los dos :: No permite saber cuál de los dos sirve.
:::
:::pista
¿Qué situación va a existir de verdad después del estudio?
:::
:::solución
La primera. Además, la varianza de cada efecto solo baja de $8\sigma^2/N$ a $6\sigma^2/N$.
:::

## Cuándo no vale
- **El efecto promedio depende de la mezcla.** Si en la vida real nadie recibirá el otro componente, ese promedio no describe nada que vaya a ocurrir.
- **"No significativa" no es "cero".** Quitar la interacción después de ver que no salió significativa deja errores estándar demasiado chicos.
- **Con muchos cambios, los grupos se multiplican.** Tres cambios dan ocho grupos y cuatro dan dieciséis, y cada uno tiene que ejecutarse bien.
- **Si se sortean colegios o centros,** la gente que cuenta es la de [[icc|grupos]], no la de personas.
- **Con tres cambios o más,** la tabla de signos calcula todos los efectos: [[dos-niveles]]. Si son demasiadas combinaciones, se prueba una [[fraccion]].

## En R
```r
asiste <- c(nada = 40, mensaje = 46, pasaje = 48, ambos = 60)
c(promedio = sum(asiste * c(-1, 1, -1, 1)) / 2,
  solo = asiste[["mensaje"]] - asiste[["nada"]],
  interaccion = sum(asiste * c(1, -1, -1, 1)))
round(100 * sqrt(c(4, 8, 16) * 0.25 / 1200), 1)   # sus errores estándar
```

## Para el informe
:::anota
"El mensaje aumentó la asistencia {1:6 puntos cuando se envió solo y 12 cuando también se pagó el pasaje}. {2:La muestra no alcanza para afirmar que uno refuerza al otro}. Se había previsto informar {3:el efecto promedio, de 9 puntos}."
1 arriba | los dos casos, por separado
2 abajo | la interacción, con su límite
3 abajo | decidido antes de ver los datos
:::

## Dónde leerlo
- Muralidharan, Romero y Wüthrich, <a href="https://www.nber.org/papers/w26562" target="_blank" rel="noreferrer">Factorial Designs, Model Selection, and (Incorrect) Inference</a>, en inglés. De ahí sale la revisión de los 27 experimentos y el consejo de dejar vacío el grupo que recibe los dos. Se leyó casi completo.

## Explícalo sin mirar
1. Por qué cada persona sirve para dos preguntas.
1. Qué diferencia hay entre el efecto solo y el efecto promedio.
1. Por qué cuesta más ver la interacción.
1. Cuándo conviene no tener el grupo que recibe los dos.
