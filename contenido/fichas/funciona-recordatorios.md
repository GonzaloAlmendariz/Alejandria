---
en: what works, nudges and reminders
simbolos: ["e", "r"]
alias: [qué funciona con recordatorios, empujones, nudges, economía del comportamiento, mensajes de texto, cartas rediseñadas, nudge units, behavioral insights]
preguntas: ["¿Cuánto mejora un recordatorio o un mensaje?", "¿Por qué lo que publican las revistas sale mucho mayor?"]
respuesta: "Un mensaje bien hecho mejora 1 o 2 puntos y cuesta casi nada. En las revistas aparecen casi 9, porque publican sobre todo los que salieron grandes."
formula: |
  $$\text{veces más muestra}=\left(\frac{\n{1}{e}}{\n{2}{r}}\right)^{2}$$
  1 arriba | efecto que se esperaba
  2 abajo | efecto que hay
  lee | la muestra se multiplica por el cuadrado de cuántas veces menor es el efecto.
figura: funciona-recordatorios
confunde:
  - [sesgo-publicacion, "Esa explica por qué faltan estudios y cómo notarlo. Aquí se ve cuánto cambia el número: seis veces."]
  - [barreras-conducta, "**\"La gente no viene porque se olvida, así que mandemos mensajes.\"** Es falso si no viene porque el pasaje cuesta mucho. La otra ficha ayuda a saber qué la detiene."]
---
## La idea
Cambiar una carta, mandar un mensaje o poner la opción buena como la de por defecto cuesta muy poco. En las revistas, esos cambios pequeños parecen poderosos. ¿Lo son?

Dos oficinas de los Estados Unidos hacían estas pruebas para gobiernos. Entregaron **todos** sus resultados, también los que salieron mal:

| De dónde vienen | Pruebas | Mejora media | Personas por grupo |
|:--|--:|--:|--:|
| Revistas académicas | 26 | 8.7 puntos | 484 |
| Las dos oficinas | 126 | 1.4 puntos | 10 006 |

Seis veces menos. La explicación principal está en la última columna. Con 484 personas por grupo, solo un efecto muy grande sale significativo, y lo que no sale significativo rara vez se publica.

**1.4 puntos no es poco si es gratis.** De 100 000 cartas, son 1400 personas más que responden. En esas oficinas partían de 17 de cada 100, así que es un 8 % más.

**Lo que hace al planificar.** Quien calcula la muestra con $e$, el efecto de las revistas, y se encuentra con $r$, el que hay, necesitaba muchas más personas: ve [[poder|poder de una prueba]].

## Un ejemplo resuelto
Con el efecto de las revistas bastarían unas 500 personas por grupo. ¿Cuántas hacen falta si el efecto es 1.4?
:::anota
$$\left(\frac{\n{1}{8.7}}{\n{2}{1.4}}\right)^2=39$$
1 arriba | lo que prometen las revistas
2 abajo | lo que se vio en las oficinas
:::
**39 veces más:** unas 19 000 por grupo. Con mensajes eso es posible, porque enviar 19 000 cuesta casi lo mismo que 500.

**La cuenta que importa.** Un mensaje a 60 000 personas cuesta 3000 soles y logra 1.4 puntos: 840 personas más vacunadas, a 3.6 soles cada una.

## Problemas
### Cuánta gente más
Se calculó una muestra de 600 por grupo para un efecto de 6 puntos. El efecto real sería de 2. ¿Cuántas personas por grupo hacen falta?
:::respuesta 5400
Correcto: nueve veces más.
:::
:::si 1800
Multiplicaste por 3. Va al cuadrado.
:::
:::si 200
Dividiste. Un efecto más chico necesita más gente.
:::
:::pista
$(6/2)^2$.
:::
:::solución
$600\cdot9=5400$.
:::
### Costo por persona que responde
Enviar 50 000 mensajes cuesta 4000 soles y sube la respuesta 1.6 puntos. ¿Cuántos soles cuesta cada persona que responde gracias al mensaje?
:::respuesta 5
Correcto.
:::
:::si 0.08
Es el costo de cada mensaje enviado. Casi todos habrían hecho lo mismo sin él.
:::
:::si 2500
Dividiste entre 1.6. Son 1.6 de cada 100, y se enviaron 50 000.
:::
:::pista
¿A cuántas personas cambió?
:::
:::solución
$50\,000\cdot0.016=800$ y $4000/800=5$.
:::
### Una promesa de 10 puntos
Un proveedor ofrece rediseñar una carta y promete subir el pago 10 puntos. Cita tres artículos. ¿Qué haces?
:::opciones
- Pedir una prueba con sorteo, con muestra para detectar 1 o 2 puntos :: Correcto. Es barato probarlo, y ese es el tamaño que suele aparecer cuando se cuentan todas las pruebas.
- Aceptar, porque hay tres artículos :: Se publican sobre todo los que salieron grandes.
- Rechazar, porque no sirve :: Un punto y medio casi gratis puede valer mucho.
:::
:::pista
¿Qué pruebas no llegan a un artículo?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Son pruebas de los Estados Unidos.** El tamaño puede cambiar en otro país.
- **No todos los cambios son mensajes.** El trato en persona, simplificar un trámite o cambiar la opción por defecto mostraron mejoras mayores.
- **Un mensaje no arregla una barrera grande.** Sin vacunas en la posta, recordar la cita molesta.

## Para el informe
:::anota
"Un recordatorio {1:suele mejorar entre 1 y 2 puntos}. Los artículos hablan de casi 9 {2:porque se publican los que salen grandes}. {3:Aquí serían 840 personas más por 3000 soles}."
1 arriba | la cifra de quienes muestran todo
2 abajo | por qué el cliente leyó otra
3 abajo | poco puede ser mucho
:::

## Dónde leerlo
- DellaVigna y Linos, <a href="https://www.nber.org/system/files/working_papers/w27594/w27594.pdf" target="_blank" rel="noreferrer">RCTs to Scale</a>, en inglés. Compara las dos oficinas con las revistas.
