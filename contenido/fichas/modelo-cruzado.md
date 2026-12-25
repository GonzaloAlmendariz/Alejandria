---
en: crosswise model
simbolos: ["λ"]
alias: [modelo cruzado, crosswise model, crosswise, falsos positivos en preguntas delicadas, respuesta aleatorizada sin dado, pregunta emparejada]
preguntas: ["¿Cómo pregunto algo delicado sin dado ni moneda?", "¿Un porcentaje más alto es más cierto?"]
respuesta: "La persona oye dos preguntas, una delicada y otra inofensiva, y dice solo si sus respuestas son iguales. Protege el secreto, pero cuenta de más si se contesta al azar."
formula: |
  $$\hat\pi=\frac{\n{1}{\lambda}+\n{2}{p}-1}{\n{3}{2p-1}}$$
  1 arriba | parte que dijo "iguales"
  2 arriba | probabilidad de la inofensiva, que se conoce
  3 abajo | lo que protege, y lo que agrega error
  lee | la parte que dijo iguales, más la probabilidad conocida, menos uno, todo dividido entre dos veces esa probabilidad menos uno.
figura: modelo-cruzado
confunde:
  - [sensible, "**\"Dio un porcentaje más alto que la pregunta directa, así que es más cierto.\"** Es falso. También sube cuando la gente contesta sin leer. En la otra ficha están la moneda y la lista. Aquí, un método que no necesita ningún objeto."]
---
## La idea
Se leen dos preguntas juntas:

- A. ¿Su madre cumple años en enero, febrero o marzo?
- B. ¿Alguna vez usó un título falso para conseguir trabajo?

La persona no contesta ninguna. Dice solo una de estas dos cosas: **"mis dos respuestas son iguales"** o **"son distintas"**. Quien oye no sabe cuándo cumple años la madre, así que no puede deducir nada.

**Se sabe cuánta gente contesta sí a la A:** cerca de 0.25, por los tres meses. Con ese dato se despeja la B. Si nadie hubiera usado un título falso, dirían "iguales" los que contestan no a la A, el 75 %. Cada persona que sí lo hizo cambia ese porcentaje.

**La ventaja** es que no hay una respuesta que parezca la segura. En la moneda, algunos dicen que no pase lo que pase.

**El problema** es que mucha gente se cansa o no entiende, y elige cualquiera. Si contesta al azar, el resultado se acerca a 50 %. Cuando la conducta es rara, eso la hace parecer más frecuente.

En Alemania se probó con cosas que casi nadie tiene. Preguntados directo, ninguno dijo haber recibido un órgano donado. Con el modelo cruzado salió **8 %**. Con una enfermedad casi inexistente allá, **5 %**.

## Un ejemplo resuelto
Contestan 1000 personas, con datos inventados. El 70 % dice "iguales":
:::anota
$$\hat\pi=\frac{\n{1}{0.70}+\n{2}{0.25}-1}{2\cdot0.25-1}=\frac{-0.05}{-0.50}=\n{3}{0.10}$$
1 arriba | dijeron "iguales"
2 arriba | enero, febrero o marzo
3 abajo | uno de cada diez
:::
El error estándar es
$$\frac{\sqrt{0.70\cdot0.30/1000}}{0.50}=0.029.$$
Es el doble que el de un porcentaje de 70 %.

**Si una parte contesta al azar.** Supón que nadie lo hizo, y que 1 de cada 10 elige sin leer:
$$0.9\cdot0+0.1\cdot0.5=0.05$$
Sale 5 %, y todo es ruido.

## Problemas
### Porcentaje estimado
La pregunta inofensiva tiene probabilidad 0.25. El 65 % dijo "iguales". ¿Qué porcentaje tiene la conducta?
:::respuesta 20 %
Correcto.
:::
:::si 10
Falta dividir entre 0.50.
:::
:::si 35
Esa es la parte que dijo "distintas". Incluye a muchos que no tienen la conducta.
:::
:::pista
Si nadie la tuviera, dirían "iguales" el 75 %.
:::
:::solución
$$\frac{0.65+0.25-1}{2\cdot0.25-1}=\frac{-0.10}{-0.50}=0.20$$
:::
### Respuestas al azar
La conducta la tiene el 10 %. El 20 % de las personas contesta al azar y las demás contestan bien. ¿Qué porcentaje saldrá en promedio?
:::respuesta 18 %
Correcto. Casi el doble del real.
:::
:::si 8
Esos son los que contestan bien. Los que eligen al azar empujan hacia el 50 %.
:::
:::si 20
Ese es el porcentaje que contesta al azar.
:::
:::pista
Los que contestan al azar aportan 50 % en promedio.
:::
:::solución
$$0.8\cdot10+0.2\cdot50=18$$
:::
### Comparación con la pregunta directa
El modelo cruzado dio 9 % y la pregunta directa, 3 %. ¿Qué conviene hacer antes de quedarse con el 9 %?
:::opciones
- Probar el método con algo que nadie tiene :: Correcto. Si ahí sale 6 %, la diferencia puede ser puro ruido.
- Nada, el más alto es el más sincero :: Eso supone que solo se miente hacia abajo. Aquí el error empuja hacia arriba.
- Promediar los dos :: El promedio de dos errores distintos no los corrige.
:::
:::pista
¿Qué resultado daría si todos contestaran sin leer?
:::
:::solución
La primera. Se agrega una pregunta de control en la misma encuesta, con otra gente elegida al azar.
:::

## Cuándo no vale
- **Se contesta a solas y rápido.** En internet nadie explica las instrucciones. Se incluye una práctica y una pregunta de control.
- **La inofensiva tiene probabilidad cercana a 0.5.** El denominador se acerca a cero y el error crece sin límite.
- **La inofensiva se puede adivinar.** Si quien entrevista conoce a la familia, ya no protege.
- **La conducta es rara.** Unos pocos distraídos pesan más que quienes la tienen.
- **La probabilidad no es la que se supone.** Los nacimientos no se reparten igual entre los meses. Se usan registros, si los hay.

## En R
```r
cruz <- function(l, p) (l + p - 1) / (2 * p - 1)
c(ejemplo = cruz(.70, .25), problema = cruz(.65, .25))       # 0.1 0.2
round(sqrt(.7 * .3 / 1000) / .5, 3)                          # 0.029
azar <- function(pi, a) (1 - a) * pi + a / 2
c(azar(0, .1), azar(.1, .2))                                 # 0.05 0.18
```

## Para el informe
:::anota
"Con el modelo cruzado, la estimación es {1:10 % (EE 2.9)}. En una pregunta de control, {2:sobre algo que nadie tiene}, el mismo método dio 1 %, {3:por lo que el ruido parece pequeño}."
1 arriba | con su error, que es grande
2 abajo | prueba del método
3 abajo | qué se concluye de esa prueba
:::

## Dónde leerlo
- <a href="https://www.cambridge.org/core/product/22D19CB6B94C6D056BD1C5D55CC43FFE/core-reader" target="_blank" rel="noreferrer">Höglinger y Diekmann (2017), Political Analysis</a>, abierto y en inglés. El experimento con el órgano donado.
- @lohr(16.3), sobre preguntas delicadas y respuesta al azar.
