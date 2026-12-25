---
en: Implicit Association Test, IAT
simbolos: []
alias: [test de asociación implícita, sesgo implícito, sesgo inconsciente, prueba de sesgo, IAT, implicit association test, implicit bias]
preguntas: ["¿Se puede medir un prejuicio que la persona no admite?", "¿Sirve la prueba de sesgo inconsciente?"]
respuesta: "Es una prueba que mide cuánto demora una persona en juntar un grupo con palabras buenas o malas. Da una señal del conjunto, y no sirve para juzgar a nadie."
formula: |
  $$D=\frac{\n{1}{b-a}}{\n{2}{s}}$$
  1 arriba | milisegundos de más en la combinación difícil
  2 abajo | cuánto varían sus tiempos
  lee | el puntaje es la diferencia de tiempos entre la desviación estándar de la persona.
figura: asociacion-implicita
confunde:
  - [escala-deseabilidad, "**\"Como no se puede fingir, dice lo que la persona de verdad piensa.\"** Es falso: la misma persona saca puntajes distintos en dos ocasiones. En la otra ficha se busca quién quiere quedar bien. Aquí se evita preguntar, y aparece otro ruido."]
---
## La idea
En la pantalla salen caras y palabras. En la primera parte se aprieta la misma tecla para "mujer" y "familia". En la segunda, para "mujer" y "carrera". **Si la segunda sale más lenta, juntar esas dos ideas cuesta más.** Los milisegundos de diferencia se dividen entre lo que varían los tiempos de la persona.

La prueba se hizo famosa porque no pregunta nada. Y ahí se le pidió demasiado.

**Lo que se sabe hoy:**
- **Cambia de una vez a otra.** En un estudio, la correlación entre dos aplicaciones fue de 0.37 a 0.40, con años de por medio.
- **Predice poco la conducta.** En una revisión, los puntajes de la prueba sobre raza explicaban cerca de 1 % de la variación.
- **No sirve para clasificar personas.** Sus autores escribieron que es problemático usarla para decir quién va a discriminar.

**Para qué queda.** Para describir asociaciones comunes en un grupo grande, o como ejercicio de reflexión. No como diagnóstico, ni para evaluar un taller con una medición antes y otra después.

## Un ejemplo resuelto
Son datos inventados. Una persona demora en promedio 700 milisegundos en la combinación fácil y 820 en la otra. Sus tiempos tienen una desviación estándar de 300:
:::anota
$$\frac{\n{1}{820-700}}{\n{2}{300}}=0.4$$
1 arriba | 120 milisegundos más
2 abajo | la variación de esa persona
:::
**Si se repite la prueba, ¿qué saldrá?** El promedio del grupo es 0 y la correlación entre dos aplicaciones, 0.40. Lo esperable es $0.4\cdot0.40=0.16$, con mucho margen. Es [[regresion-media|regresión a la media]].

**De ahí la trampa de los talleres.** Se invita a quienes salieron altos, se les da un taller y se mide otra vez. Bajan aunque el taller no haga nada.

## Problemas
### Puntaje de una persona
Una persona demora 750 milisegundos en una combinación y 900 en la otra. La desviación estándar de sus tiempos es 250. ¿Qué puntaje saca?
:::respuesta 0.6
Correcto.
:::
:::si 150
Esos son los milisegundos. Falta dividir entre su variación.
:::
:::si 3.6
Dividiste 900 entre 250. Primero se restan los dos tiempos.
:::
:::pista
$(900-750)/250$.
:::
:::solución
$$\frac{150}{250}=0.6$$
:::
### Segunda aplicación
En un grupo con promedio 0, una persona saca 0.70. La correlación entre dos aplicaciones es 0.40. ¿Qué puntaje se espera en la segunda, si nada cambió?
:::respuesta 0.28
Correcto. Baja más de la mitad sin que haya pasado nada.
:::
:::si 0.7
Eso sería si la prueba diera siempre lo mismo.
:::
:::si 0.3
Restaste. Se multiplica por la correlación.
:::
:::pista
$0.70\cdot0.40$.
:::
:::solución
$$0.70\cdot0.40=0.28$$
:::
### Taller contra el sesgo
Una entidad aplica la prueba a su personal, da un taller a los 30 puntajes más altos y repite la prueba. El promedio baja de 0.65 a 0.30. ¿El taller funcionó?
:::opciones
- No se sabe: al elegir a los más altos, bajarían igual :: Correcto. Hace falta un grupo de los altos que no reciba el taller, sorteado.
- Sí, bajó a menos de la mitad :: Con una correlación de 0.40 entre aplicaciones se esperaba 0.26 sin taller.
- No, porque 0.30 sigue siendo alto :: No hay un corte que diga qué es alto en una persona.
:::
:::pista
¿Por qué estaban esas 30 personas en el taller?
:::
:::solución
La primera. Y aun con sorteo, importa más si cambió lo que hacen: a quién contratan, cómo atienden.
:::

## Cuándo no vale
- **Contratar, ascender o sancionar.** Nunca.
- **Decir cuánta gente discrimina.** Asociar rápido dos ideas puede venir de conocer un estereotipo, sin creerlo. Para la conducta sirven los [[postulaciones-ficticias|currículos ficticios]].
- **Tiempos sin controlar.** La edad, la vista, el teclado y el teléfono cambian los tiempos.
- **Medir un cambio.** Con tan poca estabilidad hacen falta muestras muy grandes.

## En R
```r
d <- function(a, b, s) (b - a) / s
c(d(700, 820, 300), d(750, 900, 250))              # 0.4 0.6
0.40 * c(0.40, 0.70, 0.65)                         # 0.16 0.28 0.26
```

## Para el informe
:::anota
"{1:En el conjunto de los 420 participantes}, asociar 'mujer' con 'carrera' tomó {2:en promedio 0.35 desviaciones más}. {3:La prueba no permite decir nada de una persona, y no se entregaron puntajes individuales}."
1 arriba | siempre un grupo
2 abajo | la medida
3 abajo | el límite, dicho a todos
:::

## Dónde leerlo
- <a href="https://bps.org.uk/research-digest/psychologys-favourite-tool-measuring-implicit-bias-still-mired-controversy" target="_blank" rel="noreferrer">Sociedad Británica de Psicología, la controversia sobre la prueba</a>, abierto, en inglés. Qué aceptan críticos y defensores.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8167921" target="_blank" rel="noreferrer">Schimmack, 2021</a>, abierto, en inglés. La crítica más dura, con las correlaciones entre aplicaciones.
