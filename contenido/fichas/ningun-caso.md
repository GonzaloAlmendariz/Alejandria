---
en: zero events, rule of three
simbolos: []
alias: [regla del tres, rule of three, cero eventos, ningún caso, cero casos encontrados, zero events, demostrar que no existe]
preguntas: ["No encontramos ningún caso. ¿Quiere decir que no hay?", "¿Cuántos tengo que revisar para asegurar que es menos de 1 %?"]
respuesta: "No encontrar ninguno en ene casos permite descartar que ocurra en más de tres entre ene. Nunca demuestra que sea cero."
formula: |
  $$\frac{\n{1}{3}}{\n{2}{60}}=5\,\%$$
  1 arriba | sale de pedir 95 % de confianza
  2 abajo | casos revisados, ninguno con el problema
  lee | tres entre sesenta es cinco por ciento.
figura: ningun-caso
calculadora: ningun-caso
confunde:
  - [wilson, "El intervalo de siempre da 0 ± 0 cuando no hay ningún caso. Wilson lo corrige y da un límite parecido a este."]
  - [prueba-piloto, "Usa la misma regla para lo que un piloto no alcanzó a ver."]
---
## La idea
Se revisan 60 expedientes y ninguno tiene errores graves. ¿Cuántos podrían tener en todo el archivo?

Se busca el porcentaje más alto que todavía es creíble. Si fuera 10 %, no ver ninguno en 60 sería casi imposible: ocurre 2 de cada 1000 veces. Si fuera 5 %, ocurre 5 de cada 100. **Ahí se pone el límite.**
:::anota
$$\n{1}{(1-p)^n}=\n{2}{0.05}\;\Rightarrow\;p\approx\frac3n$$
1 abajo | no encontrar ninguno en $n$
2 abajo | lo que queda fuera con 95 % de confianza
:::

**Al revés dice cuántos revisar.** Para asegurar que es menos de 1 %, 300 sin ningún caso. Para menos de 0.1 %, 3000. Asegurar que es cero pide revisarlos todos.

## Un ejemplo resuelto

| Revisados, sin ninguno | Puede llegar hasta | Con la regla del tres |
|--:|--:|--:|
| 30 | 9.5 % | 10 % |
| 60 | 4.9 % | 5 % |
| 100 | 3.0 % | 3 % |
| 300 | 1.0 % | 1 % |

Una municipalidad revisa 60 de sus 4000 expedientes y no halla errores:
:::anota
$$4000\cdot\n{1}{0.05}=\n{2}{200}$$
1 abajo | hasta 5 % es creíble
2 abajo | expedientes con error, como máximo
:::

"No hay errores" es falso. "Con 95 % de confianza, menos de 5 % tiene errores" es verdad, y quizás no alcanza para lo que se quería asegurar.

**Si la revisión no ve todo,** el límite sube. Una prueba que detecta 80 de cada 100 casos equivale a haber revisado 80 % de los expedientes.

## Problemas
### Ninguno en 150
Se encuesta a 150 niños vacunados al azar y ninguno tuvo una reacción grave. ¿Hasta qué porcentaje es creíble, con 95 % de confianza?
:::respuesta 2 0.05 %
Correcto.
:::
:::si 0
Cero es lo que salió en la muestra.
:::
:::si 0.67
Eso es uno entre 150: lo que habría salido con un caso.
:::
:::pista
Tres entre 150.
:::
:::solución
$3/150=2\,\%$. Para una reacción grave, 2 % sería altísimo: hacen falta miles.
:::
### Cuántos revisar
Una empresa quiere asegurar, con 95 % de confianza, que menos de 0.5 % de sus registros tiene un error. ¿Cuántos debe revisar sin encontrar ninguno?
:::respuesta 599 2 registros
Correcto.
:::
:::si 200
Con esos se espera encontrar uno. Todavía es probable no ver ninguno.
:::
:::pista
$3/0.005$.
:::
:::solución
La regla da 600. La cuenta exacta, 598. Si aparece uno, hay que revisar más para asegurar lo mismo.
:::
### Sesenta de la misma posta
Se revisan 60 historias clínicas, todas de una misma posta, y ninguna tiene errores. ¿Qué se concluye de las 40 postas de la región?
:::opciones
- Casi nada: se revisó una posta :: Correcto. Para la región, la muestra es de una sola.
- Que menos de 5 % tiene errores en la región :: La regla supone historias elegidas al azar entre todas.
- Que menos de 5 % de las postas tiene errores :: Eso pediría revisar 60 postas.
:::
:::pista
¿De dónde se eligieron las 60?
:::
:::solución
Los errores vienen por posta: quien llena mal, llena mal muchas. Conviene revisar pocas historias en muchas postas.
:::

## Cuándo no vale
- **Si los casos no se eligieron al azar.** Revisar los 60 primeros del archivo no dice nada del resto.
- **Con una población chica,** el límite es algo menor. Si son 100 y se revisan 60, ya se vio más de la mitad.
- **Si apareció alguno,** la regla no sirve. Se usa el [[wilson|intervalo de Wilson]].

## En R
```r
n <- c(30, 60, 100, 300)
round(100 * (1 - 0.05^(1 / n)), 1)           # 9.5 4.9 3.0 1.0
ceiling(log(0.05) / log(1 - c(0.01, 0.005)))   # 299 y 598
binom.test(0, 60, alternative = "less")$conf.int[2]   # 0.0487
```

## Para el informe
"No se encontraron errores graves en los 60 expedientes revisados al azar. Con 95 % de confianza, el porcentaje en el archivo completo es menor de 5 %."

## Dónde leerlo
Una <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2550668" target="_blank" rel="noreferrer">nota en la revista médica británica</a> recuerda la regla para complicaciones que todavía no se han visto. En inglés.
