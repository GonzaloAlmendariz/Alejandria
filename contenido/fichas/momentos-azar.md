---
en: experience sampling, ecological momentary assessment
simbolos: []
alias: [muestreo de experiencias, evaluación en el momento, experience sampling, ecological momentary assessment, preguntas al celular durante el día, momentos sorteados]
preguntas: ["¿Cómo sé qué hace la gente durante el día sin que lo recuerde?", "¿Cuántos avisos por día mando?"]
respuesta: "El celular avisa en momentos sorteados y la persona dice qué hace o cómo está ahora. La parte de los avisos es la parte del tiempo."
formula: |
  $$\text{horas}=\frac{\n{1}{\text{avisos en eso}}}{\n{2}{\text{contestados}}}\cdot\text{horas del día}$$
  1 arriba | estaba haciendo eso
  2 abajo | todos los que contestó
  lee | la parte de los avisos en que hacía eso, por las horas del día en que se podía avisar.
figura: momentos-azar
confunde:
  - [uso-tiempo, "**\"Un aviso no dice cuánto duró, así que no sirve para medir tiempo.\"** Es falso: con muchos avisos, la parte de ellos es la parte del tiempo. En la otra ficha la persona cuenta su día entero, de memoria o en un diario. Aquí contesta por un instante."]
---
## La idea
"¿Cuánto tiempo pasó ayer en el transporte?" Nadie lo cronometra. **En vez de preguntar por el día, se pregunta por ahora:** suena el celular a una hora sorteada y la persona marca dónde está.

**Lo que dura más, sale más.** Si el transporte ocupa la cuarta parte del día, uno de cada cuatro avisos cae ahí.

**La hora se sortea.** Con avisos siempre a las 10, a las 2 y a las 6, la persona los espera, y nunca se ve la hora del viaje. Se parte el día en tramos y se sortea un minuto en cada uno.

**Cuánto contesta la gente.** Una revisión juntó 496 muestras. En promedio hubo unos **6 avisos al día durante 12 días**, y se contestó el **79 %**. Con pago fue el 82 % y sin él, el 76 %. Mandar más avisos por día no bajó la respuesta, aunque los estudios con más avisos también duraban menos días.

**Sirve también para el ánimo,** el dolor o las ganas de fumar: lo que cambia durante el día y se recuerda mal.

## Un ejemplo resuelto
Son datos inventados. 100 trabajadoras, 6 avisos al día, 7 días: 4200 avisos. Contestan 3300, y en 660 estaban viajando. Se avisa de 6 a. m. a 10 p. m., 16 horas:
:::anota
$$\frac{660}{\n{1}{3300}}\cdot16=3.2$$
1 abajo | solo los contestados
:::
**Viajan 3.2 horas al día en promedio.**

**Los 900 sin contestar son el riesgo.** De pie en un bus lleno no se contesta. Si la mitad de ellos fue en el transporte, serían $\frac{660+450}{4200}\cdot16=4.2$ horas.

## Problemas
### Horas en una tarea
Se enviaron 1000 avisos y se contestaron 800. En 240 la persona estaba cuidando a alguien. Los avisos cubren 15 horas del día. ¿Cuántas horas cuida, en promedio?
:::respuesta 4.5
Correcto.
:::
:::si 3.6
Dividiste entre los enviados. Eso cuenta a quien no contestó como si no cuidara.
:::
:::si 0.3
Es la parte del tiempo. Falta pasarla a horas.
:::
:::pista
$240/800$ del tiempo.
:::
:::solución
$$\frac{240}{800}\cdot15=4.5$$
:::
### Avisos en el trabajo
En una fábrica no se puede usar el celular. ¿Qué pasa con el resultado?
:::opciones
- Las horas de trabajo salen bajas y las demás, altas :: Correcto. Los avisos sin contestar no son al azar. Se pregunta después: "¿qué hacía cuando sonó a las 11?".
- Nada, porque se divide entre los contestados :: Eso supone que los perdidos eran iguales a los demás.
- Salen altas todas :: Las partes tienen que sumar el día entero.
:::
:::pista
¿Qué hacía la persona cuando no contestó?
:::
:::solución
La primera.
:::
### Un aviso por persona o muchos
Se pueden pagar 2100 respuestas. ¿Mejor 50 personas con 42 avisos cada una, o 300 con 7?
:::opciones
- 300 con 7, si se quiere el promedio de la población :: Correcto. Los avisos de una misma persona se parecen, y con más gente hay más información.
- 50 con 42, porque se conoce mejor a cada una :: Sirve para estudiar cómo cambia una persona durante el día.
- Da lo mismo, son 2100 :: Daría lo mismo si los avisos de una persona no se parecieran.
:::
:::pista
¿Qué agrega el aviso 42 de la misma persona?
:::
:::solución
La primera. Es lo mismo que con las casas de una manzana. Ve [[deff|efecto de diseño]].
:::

## Cuándo no vale
- **Lo que se busca es raro.** Una caída o una pelea casi nunca coincide con un aviso. Se pide que la persona avise cuando ocurra.
- **Contestar es peligroso.** Al manejar no se contesta. El programa debe permitir pausar.
- **La persona cambia por contestar.** Quien marca seis veces al día que está sentado termina por pararse.
- **No todos tienen un celular con datos.** Se prestan equipos o se usan llamadas.

## En R
```r
horas <- function(si, contestados, dia) si / contestados * dia
c(horas(660, 3300, 16), horas(240, 800, 15), horas(660 + 450, 4200, 16))     # 3.200000 4.500000 4.228571
```

## Para el informe
:::anota
"Se enviaron {1:seis avisos al día, en momentos sorteados, durante una semana}. {2:Se contestó el 79 %}. {3:Las trabajadoras pasan 3.2 horas al día en transporte}."
1 arriba | cuándo se preguntó
2 abajo | lo que falta
3 abajo | en horas, para que se entienda
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9999286" target="_blank" rel="noreferrer">Wrzus y Neubauer (2022)</a>, abierto y en inglés. La revisión de las 496 muestras.
