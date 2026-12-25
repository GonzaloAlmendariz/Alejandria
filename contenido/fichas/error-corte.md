---
en: classification error near a cut score
simbolos: []
alias: [aprobados por error, reprobados por error, error de clasificación en una prueba, exactitud de clasificación, classification accuracy, error estándar de medición, SEM, segunda oportunidad, repetir el examen]
preguntas: ["Reprobó por un punto. ¿Sabe menos que quien aprobó por un punto?", "¿Qué pasa si se puede dar el examen tres veces?"]
respuesta: "Todo puntaje tiene un error. Quien está cerca del corte puede quedar del lado equivocado casi la mitad de las veces, y quien está lejos, casi nunca."
figura: error-corte
confunde:
  - [corte-jueces, "Allí se decide dónde va el corte. Aquí, qué errores comete una vez puesto."]
  - [clasificacion, "Allí se cuentan los aciertos y errores de una regla con casos conocidos. Aquí, lo que se espera por el error de medición."]
---
## La idea
Si alguien diera la prueba muchas veces, sin aprender ni cansarse, sacaría puntajes algo distintos. Su promedio es su **puntaje real,** y la desviación alrededor de él es el **error estándar de medición:**
:::anota
$$\text{error de medición}=\n{1}{s}\sqrt{1-\n{2}{r}}$$
1 arriba | la desviación de los puntajes
2 abajo | la fiabilidad
:::

El corte trata igual a quien está a un punto y a quien está a veinte. El error no: solo confunde a los que están cerca.

**Dar varias oportunidades** corrige un error y agranda el otro. A quien sabe lo suficiente y tuvo un mal día, lo ayuda. A quien no sabe, le da varios intentos de tener suerte.

## Un ejemplo resuelto
Una prueba con desviación de 10 puntos y fiabilidad de 0.84. El corte es 60. El error de medición es $10\sqrt{0.16}=4$.

| Puntaje real | Debería | Queda del lado equivocado |
|--:|:--|--:|
| 50 | reprobar | 0.6 % |
| 56 | reprobar | 16 % |
| 58 | reprobar | 31 % |
| 62 | aprobar | 31 % |
| 64 | aprobar | 16 % |
| 70 | aprobar | 0.6 % |

Para el de 62:
:::anota
$$P(X<60)=\Phi\!\left(\frac{\n{1}{60-62}}{\n{2}{4}}\right)=\Phi(-0.5)=0.31$$
1 arriba | le sobran dos puntos
2 abajo | el error de medición
:::

**Con tres intentos,** quien tiene 58 aprueba al menos una vez con probabilidad $1-0.69^3=67$ %. Con uno solo, 31 %.

## Problemas
### Error de medición
Una prueba tiene una desviación de 15 puntos y una fiabilidad de 0.91. ¿Cuál es su error de medición?
:::respuesta 4.5 0.01 puntos
Correcto.
:::
:::si 1.35
Falta la raíz de $1-0.91$.
:::
:::pista
$15\sqrt{0.09}$.
:::
:::solución
$15\cdot0.3=4.5$. Una fiabilidad que suena alta deja un error de casi un tercio de la desviación.
:::
### Reprobar sabiendo
El corte es 60 y el error de medición, 4. ¿Con qué probabilidad reprueba alguien cuyo puntaje real es 66?
:::respuesta 6.7 0.1 %
Correcto.
:::
:::si 93.3
Esa es la de aprobar.
:::
:::pista
$(60-66)/4=-1.5$.
:::
:::solución
$\Phi(-1.5)=0.067$. Una de cada quince personas con ese nivel reprueba.
:::
### Uso de un puntaje cercano
En un proceso de becas, el corte es 60 y el error, 4. ¿Qué conviene hacer con quienes sacaron entre 56 y 64?
:::opciones
- Mirar otra información: una entrevista, las notas o una segunda prueba :: Correcto. Ahí es donde un dato más cambia decisiones equivocadas.
- Decidir por el puntaje, porque el corte es igual para todos :: Es igual para todos y se equivoca sobre todo en esa zona.
- Rechazarlos a todos para no equivocarse :: Rechaza a muchos que sí llegaban.
:::
:::pista
¿Dónde se concentra el error?
:::
:::solución
La información adicional cuesta. Rinde más en la zona dudosa que repartida entre todos.
:::

## Cuándo no vale
- **El error no es igual en toda la escala.** Suele ser menor donde hay muchas preguntas de esa dificultad. Una prueba para decidir en un corte debe tenerlas ahí.
- **Supone errores parecidos a una normal** y sin relación entre intentos. Quien reprueba por un tema que no entiende volverá a fallarlo.
- **No dice si el corte es justo,** solo cuántas veces la prueba no lo respeta.

## En R
```r
em <- 10 * sqrt(1 - .84); em                                # 4
real <- c(50, 56, 58, 62, 64, 70)
round(ifelse(real < 60, 1 - pnorm(60, real, em), pnorm(60, real, em)), 3)
1 - pnorm(60, 58, em)^3                                     # 0.67 con tres intentos
```

## Para el informe
"El error de medición es de 4 puntos. A los 212 postulantes que quedaron a menos de 4 puntos del corte se les hizo además una entrevista."

## Dónde leerlo
El <a href="https://www.ets.org/Media/Research/pdf/Cut_Scores_Primer.pdf" target="_blank" rel="noreferrer">manual del ETS sobre cortes</a> trata los dos errores y por qué bajar uno sube el otro. En inglés.
