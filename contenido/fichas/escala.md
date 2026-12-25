---
en: scaling up, voltage effect
simbolos: ["hat(θ)", μ, "τ", EE]
alias: [escala, escalamiento, paso a escala, piloto, scale up, voltage effect, voltage drop, contracción hacia la media, equilibrio general]
preguntas: ["El piloto salió muy bien, ¿qué efecto espero en todo el país?", "¿Por qué los programas funcionan peor al crecer?"]
respuesta: "Al pasar de un piloto a todo un país el efecto suele bajar. Antes de extenderlo se revisan cinco razones y se corrige el resultado del piloto."
formula: |
  $$\text{efecto esperado}=\mu+\frac{\n{1}{\tau^2}}{\tau^2+\n{2}{\text{EE}^2}}\,(\n{3}{\hat\theta-\mu})$$
  1 arriba | cuánto varían los programas parecidos
  2 abajo | cuánto error tiene el piloto
  3 arriba | qué tan por encima de los parecidos salió
  lee | el promedio de programas parecidos, más una parte de lo que el piloto se aparta de ese promedio.
figura: escala
confunde:
  - [otro-lugar, "Ahí se lleva el programa a otra población. Aquí además cambia el programa: quién lo aplica, cuánta gente lo recibe y cómo reacciona el resto."]
  - [regresion-media, "**\"El piloto elegido por ser el mejor es la mejor estimación de lo que pasará.\"** Es falso. Si se eligió por su resultado, una parte de ese resultado fue azar. Es la regresión a la media, con pilotos en lugar de personas."]
---
## La idea
Una ONG prueba tutorías en 20 escuelas y las notas suben 10 puntos. El ministerio las lleva a 5000 y suben 3. Nadie se equivocó al calcular. Entre el piloto y el país cambiaron varias cosas a la vez.

### Cinco razones por las que el efecto baja
| Razón | Qué pasa | Qué se revisa antes |
|---|---|---|
| Azar del piloto | Se eligió el piloto que mejor salió | Repetirlo en otro lugar |
| Participantes | Entraron los más interesados | Quiénes se inscribieron y quiénes no |
| Quién lo aplica | Pocos tutores muy buenos; después, los que haya | Probarlo con el personal real |
| Reacción del resto | Si todos se capacitan, los puestos no alcanzan | Medir también a quienes no participan |
| Costos | Se acaban los locales prestados y los voluntarios | Presupuestar a precio de mercado |

También puede ocurrir lo contrario. Una vacuna protege más cuando muchos la reciben, y un sistema informático cuesta casi lo mismo para diez escuelas que para mil.

### Corrección por el azar del piloto
La primera razón se puede calcular. Se necesita una referencia: qué efecto tuvieron **programas parecidos**.

- $\hat\theta,\;\text{EE}$ | **El efecto del piloto y su error estándar.** |
- $\mu,\;\tau$ | **El promedio de programas parecidos y cuánto varían entre sí.** Salen de un [[heterogeneidad|metaanálisis]]. |

Si el piloto es muy preciso, se le cree a él. Si tiene mucho error, se le cree más a la referencia. La fórmula supone que los efectos de los programas parecidos y el error del piloto tienen forma de campana.

## Un ejemplo resuelto
El piloto dio 10 puntos con error estándar de 2. Diez programas parecidos dan en promedio 2 puntos, y varían entre sí con $\tau=2$.
:::anota
$$2+\frac{\n{1}{4}}{4+\n{2}{4}}\,(10-2)=\n{3}{6}$$
1 arriba | lo que varían los programas
2 abajo | el error del piloto
3 arriba | se le cree a medias
:::
El efecto que se puede esperar **del mismo programa en las mismas condiciones** es 6, no 10. Las otras cuatro razones todavía no se descontaron.

### Un caso que se llevó a escala
En la India, un programa que agrupaba a los niños por lo que sabían y no por su grado mostró buenos resultados con personal de una organización. Cuando se intentó aplicarlo a través de las escuelas públicas, varias versiones casi no tuvieron efecto, porque los docentes no cambiaban su horario. Los autores probaron otras formas hasta encontrar dos que sí funcionaron con el Estado. Cada prueba respondió una pregunta sobre la aplicación, no sobre la idea.

## Problemas
### Efecto corregido
Un piloto da 9 puntos con error estándar de 3. Los programas parecidos promedian 1 y varían con $\tau=1$. ¿Qué efecto se puede esperar?
:::respuesta 1.8
Correcto. El piloto tiene tanto error que casi no cambia lo que ya se sabía.
:::
:::si 5
Ese es el punto medio. Los pesos dependen de los errores: $1/(1+9)$.
:::
:::si 8.2
Invertiste los pesos. Con un piloto impreciso pesa más la referencia.
:::
:::si 3
Usaste 1 y 3 sin elevar al cuadrado.
:::
:::pista
$1+\dfrac{1}{1+9}\cdot8$.
:::
:::solución
$1+0.1\cdot8=1.8$ puntos.
:::
### Probabilidad de que un piloto exitoso lo sea de verdad
De cada 100 ideas que se prueban, 10 funcionan. Los pilotos detectan el 80 % de las que funcionan y dan falsa alarma en el 5 % de las que no. De los pilotos significativos, ¿qué porcentaje corresponde a ideas que funcionan?
:::respuesta 64 %
Correcto. Más de un tercio de los éxitos son falsas alarmas.
:::
:::si 80
Ese es el poder: de las que funcionan, cuántas se detectan.
:::
:::si 95
Ese porcentaje es de las que no funcionan y no dan alarma.
:::
:::pista
8 aciertos y 4.5 falsas alarmas.
:::
:::solución
$8/(8+4.5)=0.64$. Si un segundo piloto independiente también sale significativo, sube a 97 %. Repetir antes de extender es barato en comparación.
:::
### Reacción del mercado
Un curso ayuda a 200 jóvenes de una ciudad a conseguir empleo. Se quiere dar a los 40 000 desempleados. ¿Qué pregunta no responde el piloto?
:::opciones
- Si hay puestos para todos, o si unos desplazan a otros :: Correcto. Con 200 personas el mercado no lo nota. Con 40 000, sí.
- Si el curso ayudó a los 200 :: Eso es lo que el piloto midió.
- Si el sorteo del piloto estuvo bien hecho :: Se revisa con el informe del piloto.
:::
:::pista
¿Qué cambia cuando casi todos tienen el mismo certificado?
:::
:::solución
La primera. Para medirlo se sortean ciudades enteras con distinta proporción de capacitados.
:::

## Cuándo no vale
- **La corrección depende de la referencia.** Si los programas parecidos no lo son tanto, el resultado se acerca al número equivocado. Se dice qué programas se usaron.
- **La lista no da un porcentaje de bajada.** No hay una regla del tipo "a escala rinde la mitad".
- **Un piloto diseñado para crecer cambia la cuenta.** Con el personal real, precios reales y lugares elegidos por sorteo, varias razones desaparecen.
- **El efecto del piloto puede venir exagerado** si tenía pocos casos: ve [[efecto-inflado|efecto inflado por poco poder]].

## En R
```r
esperado <- function(piloto, ee, mu, tau) mu + tau^2 / (tau^2 + ee^2) * (piloto - mu)
esperado(10, 2, 2, 2)                     # 6
esperado(9, 3, 1, 1)                      # 1.8
verdadero <- function(previa, poder = 0.8, alfa = 0.05) previa * poder / (previa * poder + (1 - previa) * alfa)
round(c(uno = verdadero(0.1), dos = verdadero(verdadero(0.1))), 2)      # 0.64 y 0.97
```

## Para el informe
:::anota
"El piloto subió 10 puntos. {1:A la luz de diez programas parecidos, se puede esperar cerca de 6} con las mismas condiciones. {2:No se ha probado con docentes del Estado}, y recomendamos hacerlo antes de extenderlo."
1 arriba | la corrección, con su referencia
2 abajo | la siguiente prueba que hace falta
:::

## Dónde leerlo
- Banerjee y otros, 2017, <a href="https://www.nber.org/system/files/working_papers/w22931/revisions/w22931.rev0.pdf" target="_blank" rel="noreferrer">From proof of concept to scalable policies</a>, en inglés. Cuenta el caso de la India y ordena las razones por las que un piloto no anticipa lo que pasa a escala.
- Al-Ubaydli, List y Suskind, 2019, <a href="https://www.nber.org/system/files/working_papers/w25848/w25848.pdf" target="_blank" rel="noreferrer">The science of using science</a>, en inglés. De ahí viene el cálculo de cuántos pilotos exitosos lo son de verdad.
