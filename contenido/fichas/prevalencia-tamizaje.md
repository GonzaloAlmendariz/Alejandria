---
en: screening prevalence, PHQ-9
simbolos: ["Se", "Sp"]
alias: [prevalencia con tamizaje, tamizaje, PHQ-9, cuestionario de depresión, salud mental en encuestas, depresión en encuestas, punto de corte de un cuestionario, screening]
preguntas: ["¿Cuánta gente tiene depresión según un cuestionario corto?", "¿Por qué el tamizaje da el doble de casos?", "¿Qué corte uso para informar?"]
respuesta: "Un cuestionario corto señala a quién conviene evaluar. Su porcentaje de positivos no es el de personas con el problema: cuando hay pocos casos, suele ser mucho mayor."
formula: |
  $$\text{positivos}=\n{1}{\text{Se}\cdot P}+\n{2}{(1-\text{Sp})(1-P)}$$
  1 arriba | tienen el problema y se detectan
  2 abajo | no lo tienen y salen positivos
  lee | los casos que el cuestionario encuentra, más los sanos que señala por error.
figura: prevalencia-tamizaje
confunde:
  - [corregir-clasificacion, "**\"Salió positivo el 25 %, así que el 25 % tiene depresión.\"** Es falso. Entre los positivos hay muchos sanos. En la otra ficha está la cuenta que corrige el porcentaje, con su demostración y su error. Aquí, qué hacer con un cuestionario de salud."]
---
## La idea
El PHQ-9 es un cuestionario de nueve preguntas sobre las últimas dos semanas. Da de 0 a 27 puntos. Con 10 o más se dice que salió positivo. Toma pocos minutos y lo puede hacer un encuestador.

**Se hizo para no dejar pasar casos.** En un centro de salud, a quien sale positivo lo ve un profesional. Que haya positivos de más no es grave: la entrevista los descarta.

**En una encuesta nadie los descarta.** El porcentaje de positivos se publica tal cual, y ahí el error pesa. Con ese corte, el cuestionario encuentra al 88 % de los casos y acierta con el 85 % de los sanos. Parece bueno. Pero hay muchos más sanos que enfermos, y el 15 % de muchos es bastante gente.

**Cuándo exagera y cuándo se queda corto.** Los dos errores se compensan en un solo punto:
:::anota
$$P=\frac{\n{1}{1-\text{Sp}}}{\n{2}{(1-\text{Se})+(1-\text{Sp})}}=\frac{0.15}{0.12+0.15}=0.56$$
1 arriba | error con los sanos
2 abajo | los dos errores
:::
Con menos de 56 % de casos, exagera. Casi todas las encuestas están ahí.

**Tres salidas para el informe:**
1. Llamarlo por su nombre: "síntomas de depresión según el PHQ-9", y no "depresión".
2. [[corregir-clasificacion|Corregir el porcentaje]] con los errores del cuestionario.
3. Entrevistar a una parte de los positivos y de los negativos, elegida al azar: es un [[dos-fases|muestreo en dos fases]].

## Un ejemplo resuelto
En un distrito inventado hay 1000 personas y 100 tienen depresión.

| | Salen positivas | Salen negativas |
|:--|--:|--:|
| Con depresión, 100 | 88 | 12 |
| Sin depresión, 900 | 135 | 765 |

:::anota
$$\frac{88+\n{1}{135}}{1000}=22.3\,\%$$
1 arriba | más errores que aciertos
:::
**Sale positivo el 22 % y lo tiene el 10 %.** De cada cinco positivos, tres están sanos.

**Con datos reales.** Un equipo juntó 44 estudios con 9242 personas. A todas se les hizo el PHQ-9 y una entrevista clínica. Con 10 puntos o más salió positivo el **24.6 %**. La entrevista encontró **12.1 %**. Al corregir el 24.6 % con los errores de arriba sale 13 %, cerca de lo que vio la entrevista.

**Subir el corte no lo arregla.** Con 14 puntos la diferencia promedio baja a 5 puntos. Pero de un estudio a otro puede ir de 14 por debajo a 15 por encima, y no se sabe hacia dónde falla en el tuyo.

## Problemas
### Positivos que se esperan
En una provincia el 10 % tiene ansiedad. Un cuestionario detecta al 90 % de los casos y acierta con el 80 % de los sanos. ¿Qué porcentaje saldrá positivo?
:::respuesta 27
Correcto.
:::
:::si 9
Esos son los casos detectados. Faltan los sanos que salen positivos.
:::
:::si 29
Contaste el error sobre las 100 personas, y además los detectados. El error es solo de los 90 sanos.
:::
:::pista
De cada 100, hay 10 con ansiedad y 90 sin ella.
:::
:::solución
$$0.9\cdot10+0.2\cdot90=9+18=27$$
Dos de cada tres positivos están sanos.
:::
### Uso del corte
Una región quiere dos cosas: ofrecer consulta a docentes con síntomas y publicar cuántos tienen depresión. ¿Sirve el mismo corte?
:::opciones
- Para ofrecer consulta sí. Para publicar, hay que corregir o llamarlo "síntomas" :: Correcto. En la consulta se descarta a los que no la necesitan. En la publicación nadie los descarta.
- Sí para las dos, porque es el corte validado :: Está validado para detectar personas, y no para contar cuántas son.
- No, para publicar se usa uno más alto :: El promedio se acerca, y en un estudio en particular puede fallar por mucho hacia cualquier lado.
:::
:::pista
¿Quién revisa a los positivos en cada caso?
:::
:::solución
La primera. El porcentaje con síntomas también es un dato útil, si se lo llama así.
:::
### Menos positivos que los esperados
En un pueblo salió positivo el 12 %. La especificidad publicada es 0.85. ¿Qué indica?
:::opciones
- Que la especificidad aquí es mayor que la publicada, o que hay muy pocos casos y el azar jugó en contra :: Correcto. Con 0.85 saldría positivo cerca del 15 % aunque nadie tuviera el problema.
- Que nadie tiene depresión :: No se puede afirmar. Solo se sabe que un supuesto falla.
- Que la gente mintió :: Es posible, y no es lo único que lo explica.
:::
:::pista
¿Cuántos positivos habría si nadie tuviera el problema?
:::
:::solución
La primera. Se busca una especificidad medida en gente parecida.
:::

## Cuándo no vale
- **Los errores se midieron en otra gente.** Un cuestionario probado en hospitales de otro país puede fallar distinto en hogares del tuyo. Se busca una validación local.
- **Se quiere saber de una persona.** Eso es el [[clasificacion|valor predictivo]].
- **Se compara el cambio entre dos años.** Los errores se cancelan en parte, y la subida real es mayor que la que se ve.
- **Se cambia el modo.** A solas y por computadora se reconocen más síntomas que cara a cara.
- **La entrevista clínica también falla.** Es la mejor referencia, y no es perfecta.

**Si aparece un caso grave.** Una de las preguntas es sobre hacerse daño. Antes de salir al campo se define a dónde se deriva, quién llama y en cuánto tiempo.

## En R
```r
pos <- function(P, se, sp) se * P + (1 - sp) * (1 - P)
c(distrito = pos(.10, .88, .85), ansiedad = pos(.10, .90, .80))      # 0.223 0.270
round(c(equilibrio = .15 / (.12 + .15), corregida = (.246 - .15) / .73), 2)   # 0.56 0.13
round(135 / 223, 2)                                                  # 0.61: positivos que están sanos
```

## Para el informe
:::anota
"El 24.6 % {1:obtuvo 10 puntos o más en el PHQ-9}. {2:Este resultado no equivale a un diagnóstico}. En estudios que comparan ambos, la entrevista clínica encuentra {3:cerca de la mitad}."
1 arriba | lo que se midió
2 abajo | la frase que evita el titular equivocado
3 abajo | ayuda a leer el tamaño
:::

## Dónde leerlo
- <a href="https://researchonline.lshtm.ac.uk/id/eprint/4659871" target="_blank" rel="noreferrer">Levis y otros (2020)</a>, resumen abierto en inglés. El cuestionario frente a la entrevista en 44 estudios, y los otros cortes.
- <a href="https://pubmed.ncbi.nlm.nih.gov/30967483/" target="_blank" rel="noreferrer">Levis y otros (2019)</a>, en inglés. Los aciertos del PHQ-9 con cada corte.
