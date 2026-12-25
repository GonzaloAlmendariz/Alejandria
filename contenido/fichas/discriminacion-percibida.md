---
en: perceived discrimination, one-stage and two-stage questions
simbolos: []
alias: [discriminación percibida, trato injusto, racismo, encuesta de discriminación, perceived discrimination, unfair treatment]
preguntas: ["¿Cómo pregunto si alguien fue discriminado?", "¿Nombro el motivo en la pregunta o después?"]
respuesta: "Es el trato injusto que una persona recibe y atribuye a su origen, sexo u otra característica. La cifra cambia a más del doble según cuándo se pregunte el motivo."
formula: |
  $$p=\n{1}{t}\cdot\n{2}{a}$$
  1 abajo | recibió algún trato injusto
  2 arriba | de ellos, lo atribuye a ese motivo
  lee | la discriminación es la parte con trato injusto, por la parte que lo atribuye a ese motivo.
figura: discriminacion-percibida
confunde:
  - [postulaciones-ficticias, "**\"El 21 % dice que lo discriminan: entonces al 79 % no.\"** Es falso: muchas veces no se sabe por qué a uno no lo llamaron. En la otra ficha se mide el trato con currículos ficticios. Aquí, lo que la persona notó."]
---
## La idea
A una mujer la siguen en una tienda. ¿Por su color de piel, por su ropa, por su edad? Ella tiene que adivinar. **La encuesta puede preguntar de dos maneras:**

- **En un paso.** "¿Con qué frecuencia lo tratan con menos respeto **por su origen o su color de piel?**".
- **En dos pasos.** "¿Con qué frecuencia lo tratan con menos respeto?". Y después: "¿cuál cree que fue la razón principal?".

**En California se sorteó cuál le tocaba a cada quien,** con casi 7000 adultos. En un paso, el 48.8 % contó algún trato por su origen. En dos pasos, el 20.6 %.

**Más del doble, con la misma gente.** Al nombrar el motivo, se recuerdan esos casos. Al pedir uno solo al final, quien dice "por ser mujer" ya no cuenta como discriminada por su origen, aunque haya sido por las dos cosas.

**Los autores no dicen cuál es la correcta.** Depende de qué se busca:
- **Solo un motivo,** por ejemplo el origen: un paso.
- **Todas las formas de maltrato,** para compararlas: dos pasos, y se permite **marcar varias razones.**

**Se pregunta por hechos:** "lo atendieron peor", "actuaron como si le tuvieran miedo". La palabra "discriminación" se deja para el final.

## Un ejemplo resuelto
Con las cifras de California, en la versión de dos pasos el 77.4 % contó algún trato injusto:

:::anota
$$\n{1}{77.4\,\%}\cdot\n{2}{0.266}=20.6\,\%$$
1 arriba | trato injusto, por lo que sea
2 abajo | lo atribuye a su origen
:::
**Tres de cada cuatro reciben un trato injusto alguna vez. Uno de cada cuatro de ellos lo atribuye a su origen.** La segunda parte cambia mucho entre grupos: entre los blancos quedaba 8.5 %, y entre los afroamericanos, 52.9 %.

**En las dos versiones el orden de esos dos grupos es el mismo.** Para comparar grupos sirven las dos. Para decir "cuántos", hay que decir cómo se preguntó.

## Problemas
### Motivo en dos pasos
El 60 % cuenta algún trato injusto. De ellos, el 30 % lo atribuye a su forma de hablar. ¿Qué porcentaje de toda la gente es?
:::respuesta 18
Correcto.
:::
:::si 30
Ese es entre quienes recibieron un trato injusto.
:::
:::si 90
Sumaste. El segundo porcentaje es una parte del primero.
:::
:::pista
$0.60\cdot0.30$.
:::
:::solución
$$0.60\cdot0.30=18\,\%$$
:::
### Dos versiones
Con la versión de un paso sale 45 % y con la de dos, 18 %. ¿Cuántas veces más grande es la primera?
:::respuesta 2.5
Correcto.
:::
:::si 27
Esos son los puntos de diferencia.
:::
:::si 0.4
Dividiste al revés.
:::
:::pista
$45/18$.
:::
:::solución
$$\frac{45}{18}=2.5$$
:::
### Dos motivos a la vez
Una mujer quechuahablante marca que la tratan peor en la posta. El cuestionario le pide "la razón principal". ¿Qué se cambia?
:::opciones
- Se permite marcar varias razones :: Correcto. Puede ser por su lengua, por ser mujer y por su ropa, todo junto.
- Se le pide que elija la que más le molestó :: Se perderían las otras, y ella no es dos personas.
- Se decide por ella según su aspecto :: La pregunta es qué cree ella que pasó.
:::
:::pista
¿Cuántas razones puede haber?
:::
:::solución
La primera. En el informe se cruzan: mujeres quechuahablantes frente a mujeres que hablan castellano, y a hombres.
:::

## Cuándo no vale
- **Probar que hubo discriminación.** Mide lo que se notó. Quien fue rechazado por teléfono quizás no supo por qué.
- **Decir que un grupo con cifra baja no la sufre.** Puede estar acostumbrado, o callar ante quien entrevista.
- **Comparar estudios.** Un paso contra dos pasos no se comparan nunca.
- **Quien pregunta.** El origen de quien entrevista cambia lo que se cuenta. Se anota y se revisa.

## En R
```r
round(20.6 / 77.4, 3)                       # 0.266
round(48.8 / 20.6, 1)                       # 2.4
100 * 0.60 * 0.30                           # 18
```

## Para el informe
:::anota
"{1:El 21 % contó algún trato injusto en el último año y lo atribuyó a su origen}. {2:Primero se preguntó por el trato y después por las razones, y se podían marcar varias}. {3:No se compara con encuestas que nombran el motivo en la pregunta}."
1 arriba | las dos partes
2 abajo | el orden
3 abajo | por qué otras dan más
:::

## Dónde leerlo
- <a href="https://scholar.harvard.edu/sites/scholar.harvard.edu/files/davidrwilliams/files/2011-measuring_everyday_racial-williams.pdf" target="_blank" rel="noreferrer">Experimento con las dos versiones en California, 2011</a>, abierto, en inglés. Los resultados por grupo.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5993448" target="_blank" rel="noreferrer">Reeve y otros, comparación con entrevistas</a>, abierto, en inglés. Qué entiende la gente en cada versión.
