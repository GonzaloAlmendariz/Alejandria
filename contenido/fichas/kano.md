---
en: Kano model, satisfaction coefficient
simbolos: []
alias: [modelo de kano, kano, características obligatorias, características atractivas, priorizar mejoras, must-be, delighters]
preguntas: ["¿Qué mejoras hacen feliz al cliente y cuáles solo evitan quejas?", "¿Qué agrego primero a un servicio?"]
respuesta: "Se pregunta qué sentiría la persona si una característica estuviera y qué si no estuviera. Las dos respuestas dicen si alegra, si es obligatoria o si da igual."
formula: |
  $$s=\frac{\n{1}{A+P}}{\n{2}{A+P+O+I}}$$
  1 arriba | a quienes les gusta tenerla
  2 abajo | todas las respuestas que se pueden clasificar
  lee | la satisfacción es la parte de la gente a la que le gustaría tenerla.
figura: kano
confunde:
  - [importancia-desempeno, "**\"Lo más pedido es lo que más alegra.\"** Es falso: nadie felicita a un hotel por tener agua, y todos se quejan si se corta. La otra ficha compara importancia y desempeño. Esta mira qué pasa cuando algo está y cuando no."]
---
## La idea
Hay cosas que solo se notan cuando no están. Otras alegran y nadie las extraña. Una pregunta de importancia no las separa. **Kano pregunta dos veces:**

- "¿Qué sentiría si el hotel tuviera desayuno?"
- "¿Qué sentiría si el hotel no tuviera desayuno?"

Cada una se contesta con: me gusta, lo doy por hecho, me da igual, lo tolero, no me gusta.

| Si está | Si no está | Tipo |
|:--|:--|:--|
| Me gusta | Lo doy por hecho, me da igual o lo tolero | **Atractiva**, $A$ |
| Me gusta | No me gusta | **Proporcional**, $P$ |
| Lo doy por hecho, me da igual o lo tolero | No me gusta | **Obligatoria**, $O$ |
| Lo doy por hecho, me da igual o lo tolero | Lo doy por hecho, me da igual o lo tolero | **Indiferente**, $I$ |

Si alguien contesta "me gusta" a las dos, o "no me gusta" a las dos, la respuesta es dudosa. Si prefiere que no esté, es inversa. Esas no entran en la cuenta.

**Dos números por característica.** $s$ es la parte a la que le gustaría tenerla. El otro es la parte a la que le molestaría que no estuviera:
$$m=\frac{P+O}{A+P+O+I}$$

**Un aviso.** Investigadores de Google revisaron el método con datos propios. Hallaron que las preguntas son de baja calidad, que su validez es dudosa y que con menos de 200 personas el tipo asignado puede no ser confiable.

## Un ejemplo resuelto
Son datos inventados. Un hotel pregunta a 200 huéspedes por el desayuno. Salen 70 atractivas, 50 proporcionales, 20 obligatorias, 50 indiferentes, 6 inversas y 4 dudosas.
:::anota
$$s=\frac{70+50}{\n{1}{190}}=0.63\qquad m=\frac{50+\n{2}{20}}{190}=0.37$$
1 abajo | sin las inversas ni las dudosas
2 arriba | los que lo dan por hecho
:::
Al 63 % le gustaría y al 37 % le molestaría no tenerlo. **Es algo que suma.** Se puede anunciar, y no es lo primero que hay que asegurar.

Para el agua caliente sale lo contrario: $s=0.20$ y $m=0.90$. No atrae a nadie y sin ella no vuelven.

## Problemas
### Gusto por tenerla
De 200 respuestas válidas, 30 son atractivas, 40 proporcionales, 50 obligatorias y 80 indiferentes. ¿A qué porcentaje le gustaría tenerla?
:::respuesta 35
Correcto. Las 30 atractivas y las 40 proporcionales.
:::
:::si 15
Faltan las proporcionales, a las que también les gusta.
:::
:::si 45
Ese es el porcentaje al que le molestaría que no esté.
:::
:::pista
Suma quienes contestan "me gusta" si está.
:::
:::solución
$$\frac{30+40}{200}=35\,\%$$
:::
### Molestia sin ella
De 160 personas salen 20 atractivas, 30 proporcionales, 60 obligatorias, 40 indiferentes y 10 dudosas. ¿A qué porcentaje de las válidas le molestaría que no esté?
:::respuesta 60
Correcto.
:::
:::si 56.25
Dividiste entre 160. Las dudosas no entran.
:::
:::si 40
Contaste solo las obligatorias.
:::
:::pista
Las válidas son 150.
:::
:::solución
$$\frac{30+60}{150}=60\,\%$$
:::
### Mejora obligatoria
En una clínica, "que la cita empiece a la hora" sale como obligatoria. ¿Qué se hace con ese resultado?
:::opciones
- Cumplirlo antes de agregar servicios nuevos :: Correcto. Si no se cumple, lo demás no lo compensa.
- Anunciarlo como la gran ventaja de la clínica :: La gente ya lo da por hecho. Solo se nota cuando no se cumple.
- Dejarlo, porque a pocos les entusiasma :: No entusiasma, y su ausencia molesta mucho.
:::
:::pista
¿Qué pasa cuando está y cuando no?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La muestra es chica.** Con menos de 200 personas el tipo que gana puede cambiar por azar. Se dan los porcentajes, con su margen.
- **Se da solo el tipo más frecuente.** Con 35 % y 33 %, el primero no gana nada. Pueden ser dos grupos de clientes distintos.
- **La gente no conoce la característica.** No puede decir qué sentiría.
- **Se guarda el resultado por años.** Lo que hoy sorprende mañana se da por hecho.
- **Hay que decidir entre varias mejoras.** [[mejor-peor|Mejor y peor]] o el [[conjunto|análisis conjunto]] obligan a escoger, y eso Kano no lo hace.

## En R
```r
kano <- function(A, P, O, I) round(c(gusta = A + P, molesta = P + O) / (A + P + O + I), 2)
kano(70, 50, 20, 50)                                  # 0.63 0.37
rbind(kano(30, 40, 50, 80), kano(20, 30, 60, 40))     # 0.35 0.45; 0.33 0.60
# De las dos respuestas al tipo
tipo <- function(si, no) ifelse(si == "gusta" & no == "disgusta", "P",
  ifelse(si == "gusta" & no == "gusta" | si == "disgusta" & no == "disgusta", "dudosa",
  ifelse(si == "gusta", "A", ifelse(si == "disgusta" | no == "gusta", "inversa",
  ifelse(no == "disgusta", "O", "I")))))
tipo(c("gusta", "gusta", "igual", "igual"), c("disgusta", "igual", "disgusta", "igual"))   # P A O I
```

## Para el informe
:::anota
"A {1:63 % de los huéspedes le gustaría el desayuno}, y a {2:37 % le molestaría que no lo hubiera}. {3:Base: 190 respuestas válidas de 200}."
1 arriba | lo que suma
2 abajo | lo que resta
3 abajo | sin inversas ni dudosas
:::

## Dónde leerlo
- <a href="https://conductscience.com/experience/kano-model" target="_blank" rel="noreferrer">Modelo de Kano, Conduct Science</a>, abierto y en inglés. La tabla completa y las dos cuentas.
- <a href="https://research.google/pubs/pub51893" target="_blank" rel="noreferrer">Revisión crítica del análisis de Kano, Google</a>, en inglés. Se leyó el resumen. Por qué desconfiar y qué usar en su lugar.
