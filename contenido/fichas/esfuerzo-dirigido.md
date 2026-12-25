---
en: responsive and adaptive survey design
simbolos: []
alias: [diseño adaptativo de campo, responsive design, adaptive survey design, dirigir el esfuerzo de campo, parar en un grupo y seguir en otro, prioridad de casos, equilibrio de la respuesta]
preguntas: ["¿A qué casas mando al equipo la última semana?", "¿Conviene seguir donde ya contestaron muchos?"]
respuesta: "Se mira cada día qué grupos van contestando menos y se manda ahí el esfuerzo. Donde ya se alcanzó la meta, se para. Busca equilibrio, más que una tasa alta."
formula: |
  $$\text{visitas}=\frac{\n{1}{\text{entrevistas que faltan}}}{\n{2}{\text{entrevistas por visita}}}$$
  1 arriba | para llegar a la meta del grupo
  2 abajo | lo que se logra en ese grupo
  lee | las entrevistas que faltan en el grupo, divididas entre las que se logran por visita.
figura: esfuerzo-dirigido
confunde:
  - [tasas, "**\"La meta del campo es la tasa más alta.\"** Es falso. Subirla con más gente de la que ya contesta deja el mismo sesgo. En la otra ficha se calcula la tasa. Aquí se decide dónde trabajar para que los grupos queden parejos."]
---
## La idea
Queda una semana de campo. El equipo prefiere las zonas donde la gente abre: rinden más entrevistas por día. **La tasa sube y el desequilibrio también.**

**La alternativa es decidir con los datos de cada noche:**
1. Se calcula la tasa por grupo, con lo que se sabe de todos los sorteados.
1. Donde ya se llegó a la meta, se para.
1. Ese equipo pasa a los grupos con menos respuesta.
1. Si insistir no alcanza, se cambia la oferta: otro horario, otro encuestador, un cuestionario más corto, un regalo mayor.

**Qué se gana, según lo publicado.** Una revisión de estos diseños concluye que el equilibrio mejora **un poco**, y que la tasa y el costo casi no cambian. En un ejercicio con datos suecos, parar en cada grupo al llegar al 50 % dio la muestra más equilibrada y ahorró más de un tercio de las llamadas.

**Lo que más falla es que no se cumple.** Los encuestadores siguen su ruta de siempre. La orden del día tiene que llegar como una lista de casas.

## Un ejemplo resuelto
Son datos inventados. La meta es 50 % en cada zona:

| | Sorteadas | Contestaron | Tasa | Faltan | Entrevistas por visita |
|:--|--:|--:|--:|--:|--:|
| Barrio A | 200 | 130 | 65 % | 0 | 0.40 |
| Barrio B | 200 | 60 | 30 % | 40 | 0.10 |

:::anota
$$\frac{\n{1}{40}}{\n{2}{0.10}}=400\text{ visitas}$$
1 arriba | de 60 a 100
2 abajo | una de cada diez
:::
**Las mismas 400 visitas en A darían, mientras quedaran casas, cuatro veces más entrevistas.** La tasa total subiría más y la encuesta hablaría casi solo de A.

**Si no hay para 400 visitas,** se sortean 20 de las 140 casas de B que faltan, y se les dedica todo. Es la [[segunda-visita|segunda visita]], y no pierde la probabilidad.

## Problemas
### Visitas que faltan
En una zona se sortearon 300 casas y contestaron 90. La meta es 40 %. Allí se logra una entrevista cada 5 visitas. ¿Cuántas visitas hacen falta?
:::respuesta 150
Correcto.
:::
:::si 600
Calculaste para lograr las 120. Ya hay 90.
:::
:::si 6
Dividiste entre 5 en vez de multiplicar. Cada entrevista cuesta 5 visitas.
:::
:::pista
La meta son 120 entrevistas y faltan 30.
:::
:::solución
$$30\cdot5=150$$
:::
### Tasa y equilibrio
Plan 1: los dos grupos terminan con 50 % y 50 %. Plan 2: 80 % y 40 %. Los grupos son del mismo tamaño y piensan distinto. ¿Cuál se prefiere?
:::opciones
- El 1: tasa menor y grupos parejos :: Correcto. En el 2, el primer grupo pesa el doble que el otro. Se puede corregir con pesos, y la gente que contestó dentro de cada grupo sigue sin conocerse.
- El 2, porque su tasa es 60 % :: Sube la tasa con más de los mismos.
- Da igual, porque la tasa pasa de 50 % en los dos :: El desequilibrio es distinto.
:::
:::pista
¿Quién queda de más en el plan 2?
:::
:::solución
La primera. En el 2 hay más entrevistas, así que el azar pesa menos. Si se ajusta por grupo, la ventaja del 1 se reduce.
:::
### Mismo esfuerzo, misma gente
Se hicieron tres rondas más de visitas, iguales a las anteriores, y ningún resultado cambió. ¿Qué conviene?
:::opciones
- Cambiar algo: horario, oferta o encuestador, o terminar :: Correcto. Repetir lo mismo trae a gente parecida a la que ya contestó.
- Hacer tres rondas más :: Si no movió nada, tampoco lo hará ahora.
- Concluir que no hay sesgo :: Solo se sabe que ese esfuerzo no trae a gente distinta.
:::
:::pista
¿A quién trae cada método?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **No se sabe nada de los que faltan.** Sin su zona o tipo de casa no se pueden formar grupos.
- **Los grupos no se relacionan con el tema.** Se equilibra algo que no importa.
- **Se decide a ojo.** "Ya hay muchos, vámonos" no es una regla. La meta y el momento de parar se escriben antes.
- **Cambia la oferta y no se anota.** Se guarda qué recibió cada casa, para poder comparar.

## En R
```r
visitas <- function(sorteadas, hechas, meta, por_visita) max(0, sorteadas * meta - hechas) / por_visita
c(B = visitas(200, 60, .50, .10), A = visitas(200, 130, .50, .40), problema = visitas(300, 90, .40, 1/5))    # 400 0 150
```

## Para el informe
:::anota
"Al llegar al {1:50 % de respuesta en una zona, el equipo pasó a las que tenían menos}. {2:La tasa final va de 46 % a 55 % entre zonas}; {3:a mitad del campo iba de 30 % a 65 %}."
1 arriba | la regla
2 abajo | cómo terminó
3 abajo | qué se corrigió
:::

## Dónde leerlo
- <a href="https://www150.statcan.gc.ca/n1/pub/12-001-x/2021001/article/00006-eng.pdf" target="_blank" rel="noreferrer">Una revisión en Survey Methodology (2021)</a>, abierta y en inglés. Qué se ha probado y cuánto sirvió.
