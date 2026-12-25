---
en: correspondence study, audit study
simbolos: []
alias: [estudio de correspondencia, currículos ficticios, discriminación laboral, discriminación en el empleo, audit study, correspondence study, cv falsos]
preguntas: ["¿Cómo se mide la discriminación si nadie la admite?", "¿Los apellidos cambian la respuesta de una empresa?"]
respuesta: "Se envían a cada aviso dos currículos iguales con distinto apellido y se cuenta a cuál llaman. Solo informan los avisos que llamaron a uno y no al otro."
formula: |
  $$\text{diferencia}=\frac{\n{1}{b}-\n{2}{c}}{\n{3}{n}}$$
  1 arriba | avisos que llamaron solo al primero
  2 arriba | avisos que llamaron solo al segundo
  3 abajo | todos los avisos
  lee | los avisos que llamaron solo al primero menos los que llamaron solo al segundo, entre todos los avisos.
figura: postulaciones-ficticias
confunde:
  - [pareadas, "**\"Si a los dos los llaman poco, no hay discriminación.\"** Es falso: se mira a quién llaman cuando eligen a uno solo. La otra ficha explica la cuenta con mediciones de a dos. Aquí se usa para algo que las empresas no van a reconocer en una entrevista."]
---
## La idea
Si se le pregunta a una empresa si discrimina, dice que no. Quizá lo cree. **Entonces se mira lo que hace.**

1. Se escriben currículos parecidos: misma edad, estudios y experiencia.
2. **Se sortea** cuál lleva un apellido y cuál el otro, o cuál lleva la foto de una mujer y cuál la de un hombre.
3. Se envían los dos al mismo aviso, con unas horas de diferencia y en orden sorteado.
4. Se anota a quién llaman. Si llaman, se agradece y se rechaza pronto.

Como lo demás es igual y lo que cambia se sorteó, la diferencia viene del apellido.

**Un caso en Lima.** Se enviaron 4820 currículos a 1205 avisos. Llamaron al **15.9 %** de los que tenían apellido europeo y al **8.8 %** de los que tenían apellido quechua, con la misma preparación. Quien tiene un apellido quechua necesita unas 18 postulaciones para recibir las llamadas que el otro recibe con 10.

## Un ejemplo resuelto
Son datos inventados. A 400 avisos se envían dos currículos, A y B:

| | Llamaron a B | No llamaron a B |
|:--|--:|--:|
| Llamaron a A | 30 | 42 |
| No llamaron a A | 18 | 310 |

A 72 de 400 llamaron a A, el 18 %. A B, 48, el 12 %.
:::anota
$$\frac{\n{1}{42}-\n{2}{18}}{400}=6\text{ puntos}$$
1 arriba | solo a A
2 arriba | solo a B
:::
Los 30 que llamaron a los dos y los 310 que no llamaron a ninguno se cancelan.

**¿Puede ser azar?** El error estándar usa solo los avisos que distinguieron:
$$\frac{\sqrt{42+18-\frac{(42-18)^2}{400}}}{400}=1.9\text{ puntos}$$
El intervalo va de 2.3 a 9.7 puntos. **La diferencia no se explica solo por azar.**

## Problemas
### Diferencia en puntos
Se envían dos currículos a 500 avisos. Llaman a los dos en 35, solo al primero en 45 y solo al segundo en 20. ¿De cuántos puntos es la diferencia?
:::respuesta 5
Correcto.
:::
:::si 13
Sumaste los dos grupos. Unos favorecen al primero y otros al segundo.
:::
:::si 16
Es el porcentaje de llamadas del primero.
:::
:::pista
$45-20$, entre los 500 avisos.
:::
:::solución
$$\frac{45-20}{500}=0.05$$
:::
### Diferencia en veces
En 300 avisos llaman a los dos en 20, solo al primero en 40 y solo al segundo en 10. ¿Cuántas veces más llamadas recibe el primero?
:::respuesta 2
Correcto. Son 60 llamadas contra 30.
:::
:::si 4
Dividiste solo 40 entre 10. A los dos también los llamaron otras 20 veces.
:::
:::si 10
Es la diferencia en puntos.
:::
:::pista
El primero recibió $20+40$ llamadas.
:::
:::solución
$$\frac{20+40}{20+10}=2$$
:::
### Lo que no dice
Un estudio encuentra que llaman la mitad a las mujeres para puestos de gerencia. Un titular dice "contratan a la mitad de mujeres". ¿Está bien?
:::opciones
- No: se midió la llamada, y no la contratación ni el sueldo :: Correcto. Después de la llamada puede haber más discriminación, o menos. Además solo se probaron avisos públicos, y muchos puestos de gerencia se llenan por contactos.
- Sí, sin llamada no hay contrato :: Es cierto que ayuda, pero la proporción en contratos puede ser otra.
- Sí, si la muestra es grande :: El tamaño no convierte una llamada en un contrato.
:::
:::pista
¿Dónde termina el experimento?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **El apellido dice también otra cosa.** Puede sugerir barrio o dinero. Se elige con una prueba previa qué piensa la gente de cada apellido.
- **Los dos currículos se parecen demasiado.** La empresa sospecha. Se cambian el formato y la redacción, por sorteo.
- **Un solo nivel de preparación.** Si todos los currículos son muy buenos o muy malos, la diferencia puede salir inflada o escondida. Se envían de varios niveles.
- **No pasó por un comité de ética.** Se engaña a empresas y se les quita tiempo. Se justifica, se reduce al mínimo y no se publica ningún nombre.

## En R
```r
n <- 400; b <- 42; c0 <- 18; d <- (b - c0) / n; ee <- sqrt(b + c0 - (b - c0)^2 / n) / n
round(100 * c(diferencia = d, ee = ee, desde = d - 1.96 * ee, hasta = d + 1.96 * ee), 1)     # 6.0 1.9 2.3 9.7
mcnemar.test(matrix(c(30, 18, 42, 310), 2), correct = FALSE)$p.value                         # 0.001945774
c(100 * (45 - 20) / 500, (20 + 40) / (20 + 10))                                              # 5 2
```

## Para el informe
:::anota
"Con {1:la misma preparación, sorteando el apellido}, llamaron al 18 % de unos y al 12 % de otros. {2:La diferencia es de 6 puntos, entre 2.3 y 9.7}. {3:El estudio mide llamadas a avisos públicos}."
1 arriba | por qué se puede atribuir al apellido
2 abajo | con su intervalo
3 abajo | hasta dónde llega
:::

## Dónde leerlo
- <a href="https://core.ac.uk/download/51208958.pdf" target="_blank" rel="noreferrer">Galarza y Yamada (2012)</a>, abierto y en inglés. El estudio de Lima, con apellidos, sexo y apariencia.
- <a href="https://docs.iza.org/dp5263.pdf" target="_blank" rel="noreferrer">Neumark (2010)</a>, abierto y en inglés. Por qué conviene enviar currículos de varios niveles.
