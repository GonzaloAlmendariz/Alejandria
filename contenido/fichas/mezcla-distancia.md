---
en: Gower distance
simbolos: ["d_ij"]
alias: [distancia de Gower, Gower distance, distancia con variables mezcladas, mixed data distance, similitud entre casos, PAM, k-medoids, k medoides]
preguntas: ["Tengo edad, sexo y región. ¿Cómo mido qué tan parecidas son dos personas?", "¿Puedo hacer grupos con preguntas de sí o no?"]
respuesta: "Para agrupar gente hay que medir qué tan distintas son dos personas. Gower compara variable por variable, siempre de 0 a 1, y saca el promedio."
formula: |
  $$\frac{\n{1}{0.5}+\n{2}{0.2}+\n{3}{0}+1}{4}=0.425$$
  1 arriba | edad: la mitad del rango
  2 abajo | ingreso: la quinta parte
  3 arriba | la misma zona
  lee | la suma de cuatro diferencias entre cuatro.
figura: mezcla-distancia
confunde:
  - [k-medias, "K medias necesita promedios, y no hay promedio entre costa y sierra. Con Gower se usa otro método, que elige como centro a una persona real de cada grupo."]
  - [correlacion, "La correlación dice si dos preguntas van juntas. La distancia dice si dos personas se parecen."]
---
## La idea
Antes de agrupar hay que decidir qué quiere decir "parecido". Con edad en años e ingreso en soles, restar directo no sirve: 1000 soles pesarían más que toda una vida. Y entre costa y sierra no hay resta posible.

**Gower lo resuelve en dos pasos:**
1. **Cada variable da un número de 0 a 1.** Si es un número, la diferencia se divide entre el rango que hay en los datos. Si es una categoría, vale 0 si coinciden y 1 si no.
2. **Se promedian.**

El resultado se lee solo: 0 son idénticas y 1, opuestas en todo.

**Una pregunta que falta se salta,** y se promedia con las demás.

**Las decisiones siguen siendo de quien analiza.** Si entran ocho preguntas de ingreso y una de edad, el ingreso manda. Se puede dar un peso a cada variable para compensarlo.

## Un ejemplo resuelto
Tres personas, datos inventados. En la base, la edad va de 20 a 60 y el ingreso de 1000 a 3000:

| | Edad | Ingreso | Zona | Trabaja |
|:--|--:|--:|:--|:--|
| Ana | 20 | 1000 | urbana | sí |
| Beto | 40 | 1400 | urbana | no |
| Carla | 60 | 3000 | rural | sí |

Entre Ana y Beto:
:::anota
$$\n{1}{\frac{20}{40}}=0.5\qquad\n{2}{\frac{400}{2000}}=0.2\qquad\n{3}{0}\qquad1$$
1 arriba | años de diferencia entre el rango
2 abajo | soles entre el rango
3 arriba | misma zona
:::
El promedio es $1.7/4=0.425$. Entre Ana y Carla sale 0.75, y entre Beto y Carla, 0.825. **Los más parecidos son Ana y Beto.**

**Para formar los grupos** se usa el método de los medoides, `pam` en R. Funciona como k medias, y el centro de cada grupo es la persona que está más cerca de todas las demás. Eso ayuda a contarlo: "el grupo 2 se parece a esta persona".

## Problemas
### Distancia entre dos hogares
Dos hogares difieren en 3 miembros, y el rango en la base es 12. Los dos tienen agua. Uno tiene auto y el otro no. ¿Cuál es su distancia de Gower?
:::respuesta 0.417 0.003
Correcto.
:::
:::si 1.25
Esa es la suma. Falta dividir entre las tres variables.
:::
:::si 0.25
Esa es solo la parte de los miembros.
:::
:::pista
$(3/12+0+1)/3$.
:::
:::solución
$1.25/3=0.417$.
:::
### Una pregunta sin respuesta
Dos personas se comparan en cinco variables. En una falta el dato. Las otras cuatro suman 1.2. ¿Cuál es la distancia?
:::respuesta 0.3 0.002
Correcto.
:::
:::si 0.24
Dividiste entre cinco, como si la que falta fuera una coincidencia.
:::
:::si 0.44
Contaste la que falta como una diferencia completa.
:::
:::pista
Se promedian las que hay.
:::
:::solución
$1.2/4=0.3$.
:::
### Un ingreso enorme
En la base hay un hogar con 90 mil soles de ingreso y los demás no pasan de 6 mil. ¿Qué le hace a la distancia de Gower?
:::opciones
- Casi borra el ingreso: las demás diferencias quedan cerca de 0 :: Correcto. El rango lo fija el valor extremo.
- Nada, porque todo queda entre 0 y 1 :: Queda entre 0 y 1, y muy apretado cerca del 0.
- Hace que el ingreso pese más :: Pesa menos entre los hogares comunes.
:::
:::pista
¿Entre cuánto se divide la diferencia?
:::
:::solución
Dos hogares con 1000 y 6000 soles quedarían a 0.06. Se usa el logaritmo, los puestos, o se recorta el valor extremo antes.
:::

## Cuándo no vale
- **Las categorías pesan más que los números.** Un sí o no da 0 o 1, y una edad suele dar 0.2 o 0.3. Conviene revisar qué variables mandan.
- **Una pregunta con orden** no debería contarse como una categoría cualquiera. Entre "nada" y "poco" hay menos distancia que entre "nada" y "mucho".
- **Con muchos sí o no poco frecuentes,** dos personas se parecen solo porque ninguna hace nada. Hay distancias que cuentan solo los síes.
- **Con decenas de miles de casos** hay que guardar todas las parejas, y la memoria no alcanza.

## En R
```r
library(cluster)
d <- data.frame(edad = c(20, 40, 60), ingreso = c(1000, 1400, 3000),
                zona = factor(c("urbana", "urbana", "rural")), trabaja = factor(c("sí", "no", "sí")))
daisy(d, metric = "gower")                # 0.425, 0.750 y 0.825
# grupos <- pam(daisy(base, "gower"), k = 3); base[grupos$id.med, ] son los centros
```

## Para el informe
"El parecido entre personas se midió con la distancia de Gower, que combina edad, ingreso, zona y ocupación en una escala de 0 a 1. Los grupos se formaron con el método de los medoides."

## Dónde leerlo
Dolnicar, Grün y Leisch comparan <a href="https://link.springer.com/chapter/10.1007/978-981-10-8818-6_7" target="_blank" rel="noreferrer">varias distancias para segmentar</a> y advierten que la distancia suele importar más que el método. Libro de acceso abierto, en inglés.
