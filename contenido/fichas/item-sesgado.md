---
en: differential item functioning, DIF, Mantel-Haenszel
simbolos: []
alias: [funcionamiento diferencial, DIF, sesgo de un ítem, pregunta sesgada, Mantel-Haenszel, equidad de una prueba, invariancia]
preguntas: ["¿Esta pregunta perjudica a los alumnos rurales?", "Un grupo acierta menos. ¿La pregunta es injusta?"]
respuesta: "Una pregunta funciona distinto en un grupo cuando, entre personas con el mismo puntaje total, un grupo la acierta menos. Que un grupo acierte menos en general no lo prueba."
formula: |
  $$\widehat{\text{RM}}=\frac{\sum\n{1}{a_kd_k}/n_k}{\sum\n{2}{b_kc_k}/n_k}$$
  1 arriba | en cada nivel: aciertos de uno por fallas del otro
  2 abajo | y al revés
  lee | la razón de momios común es la suma, en cada nivel, de a por d entre n, dividida entre la suma de b por c entre n.
figura: item-sesgado
confunde:
  - [subgrupos, "**\"La acierta el 68 % de los urbanos y el 43 % de los rurales: está sesgada.\"** Es falso. Puede ser que un grupo haya tenido mejor escuela. Se comparan personas con el mismo puntaje."]
  - [traduccion, "Una mala traducción es una causa frecuente. Este análisis la detecta cuando ya hay datos."]
---
## La idea
En una prueba de matemática, los alumnos urbanos aciertan más casi todas las preguntas. Eso puede ser una diferencia real de aprendizaje, y la prueba hace bien en mostrarla.

Otra cosa es una pregunta sobre boletos de metro. Un alumno rural que sabe lo mismo de matemática la falla más, porque no conoce el metro. Ahí la pregunta mide algo de más.

**Para separarlas** se compara a personas con el mismo puntaje en toda la prueba. Si aun así un grupo acierta menos, la pregunta funciona distinto. Se dice que tiene funcionamiento diferencial, DIF por sus siglas en inglés.

El método más usado, de Mantel y Haenszel, arma una tabla de dos por dos en cada nivel de puntaje y junta las razones de momios. En cada nivel $k$, $a_k$ y $b_k$ son los que aciertan y fallan del primer grupo, y $c_k$ y $d_k$, los del segundo. $n_k$ es el total del nivel. Un resultado de 1 quiere decir que funciona igual.

## Un ejemplo resuelto
Dos preguntas, con 400 alumnos en cada zona. Datos inventados:

| Puntaje total | Alumnos urbanos | Alumnos rurales |
|:--|--:|--:|
| Bajo | 100 | 300 |
| Alto | 300 | 100 |

**Pregunta 1.** Aciertan 30 % en el nivel bajo y 80 % en el alto, en las dos zonas. En total aciertan 67.5 % de los urbanos y 42.5 % de los rurales. Son 25 puntos de diferencia, y la pregunta funciona igual para todos: la diferencia viene de cuántos hay en cada nivel.

**Pregunta 2.** En el nivel bajo aciertan 50 % de los urbanos y 30 % de los rurales. En el alto, 90 % y 80 %.
:::anota
$$\widehat{\text{RM}}=\frac{\n{1}{\frac{50\cdot210}{400}}+\n{2}{\frac{270\cdot20}{400}}}{\frac{50\cdot90}{400}+\frac{30\cdot80}{400}}=\frac{39.75}{17.25}=2.30$$
1 arriba | nivel bajo
2 arriba | nivel alto
:::

Con el mismo puntaje, los momios de acertar de un alumno urbano son 2.3 veces los de uno rural. Esta pregunta se revisa.

## Problemas
### Diferencia que viene del puntaje
Una pregunta la acierta el 20 % en el nivel bajo y el 70 % en el alto, en los dos grupos. El grupo A tiene la mitad de sus alumnos en cada nivel. El B tiene el 80 % en el bajo. ¿Cuántos puntos porcentuales más acierta A en total?
:::respuesta 15
Correcto.
:::
:::si 0
En cada nivel no hay diferencia. En el total sí, porque B tiene más alumnos en el nivel bajo.
:::
:::si 50
Esa es la diferencia entre niveles.
:::
:::pista
A: $0.5\cdot20+0.5\cdot70$.
:::
:::solución
A acierta 45 % y B, $0.8\cdot20+0.2\cdot70=30$ %. Son 15 puntos, sin que la pregunta trate distinto a nadie.
:::
### Razón de momios en un nivel
Entre alumnos con el mismo puntaje, acierta el 60 % de las mujeres y el 50 % de los hombres. ¿Cuál es la razón de momios?
:::respuesta 1.5
Correcto.
:::
:::si 1.2
Esa es la razón de proporciones.
:::
:::pista
$0.6/0.4$ entre $0.5/0.5$.
:::
:::solución
$1.5/1=1.5$. En este nivel, la pregunta favorece a las mujeres. Falta ver si pasa en los demás.
:::
### Qué hacer con la pregunta
Una pregunta sobre cosechas favorece a los alumnos rurales con el mismo puntaje. Un comité dice que medir ese contexto es parte del currículo. ¿Se quita?
:::opciones
- No necesariamente: el número avisa y la decisión es de contenido :: Correcto. Si lo que favorece es parte de lo que se quiere medir, puede quedarse.
- Sí, siempre que la prueba sea significativa :: Con muchos alumnos, casi todas salen significativas. Importan el tamaño y la causa.
- No, porque favorece al grupo con menos ventajas :: La regla debe ser la misma en las dos direcciones.
:::
:::pista
¿Lo que diferencia a los grupos es algo que la prueba quiere medir?
:::
:::solución
Se escribe la razón de la decisión. Si se quita una pregunta, se vuelve a calcular el puntaje y a revisar las demás.
:::

## Cuándo no vale
- **Si casi toda la prueba está sesgada,** el puntaje total también, y comparar "personas con el mismo puntaje" deja de tener sentido.
- **Si la ventaja cambia de lado,** un grupo gana entre los que saben poco y el otro entre los que saben mucho. La razón común da 1 y no lo ve. Se usa una regresión logística con el puntaje, el grupo y su producto.
- **Con muchas preguntas,** algunas salen por azar: [[muchas|comparaciones múltiples]].

## En R
```r
tabla <- array(c(50, 90, 50, 210,  270, 80, 30, 20), c(2, 2, 2),
               list(zona = c("urbana", "rural"), acierta = c("si", "no"), nivel = c("bajo", "alto")))
round(mantelhaen.test(tabla)$estimate, 2)       # 2.30
# con regresion logistica: glm(acierta ~ puntaje * zona, family = binomial)
```

## Para el informe
"Se revisó si alguna pregunta funcionaba distinto por zona o por sexo entre alumnos con el mismo puntaje. Dos de 40 favorecían a la zona urbana, por su contexto, y se quitaron."

## Dónde leerlo
<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5978544" target="_blank" rel="noreferrer">Un estudio que compara tres métodos</a> para detectarlo, en inglés: Mantel-Haenszel, regresión logística y teoría de respuesta al ítem.
