---
en: Chao estimator, unseen species
simbolos: []
alias: [estimador de chao, chao1, chao2, especies no vistas, good-turing, cobertura de la muestra, temas que faltan]
preguntas: ["¿Cuántos temas me faltan por descubrir?", "¿Cuántos tipos hay que todavía no aparecen en mi muestra?"]
respuesta: "Lo que apareció una sola vez avisa de lo que no apareció. Con los temas dichos por una persona y los dichos por dos se calcula cuántos faltan, como mínimo."
formula: |
  $$\text{temas}\ge\n{1}{T}+\frac{\n{2}{a}^2}{2\,\n{3}{b}}$$
  1 abajo | temas distintos que ya salieron
  2 arriba | los que dijo una sola persona
  3 abajo | los que dijeron exactamente dos
  lee | los temas son, por lo menos, los que ya salieron, más los de una persona al cuadrado entre el doble de los de dos.
figura: temas-no-vistos
confunde:
  - [saturacion, "**\"Ya no salió nada nuevo en la última entrevista, así que no falta nada.\"** Es falso: puede ser suerte. En la otra ficha se decide cuándo parar. Aquí se calcula cuánto falta con lo que ya se tiene."]
---
## La idea
Un biólogo cuenta especies de aves. Vio 24. Si casi todas aparecieron muchas veces, debe quedar poco por ver. Si la mitad apareció una sola vez, seguro hay varias que no vio. **Las que se vieron una vez están a un paso de no haberse visto.**

Lo mismo pasa con los problemas que nombra un barrio, los tipos de error de una base o los oficios de una feria.

La cuenta la propuso Anne Chao para especies. Da un **mínimo**: puede haber más. Usarla con temas de entrevistas es llevarla a otro campo, y conviene decirlo en el informe.

**Una segunda cifra útil.** De todas las menciones, la parte que corresponde a temas dichos una sola vez estima qué tan probable es que la próxima mención sea algo nuevo. Con 6 de 120 menciones, un 5 %.

**Lo que cuenta es la persona.** Si alguien repite un tema tres veces, vale uno.

## Un ejemplo resuelto
Son datos inventados. En 20 entrevistas salieron 24 temas. A 6 los dijo una sola persona, y a 4, exactamente dos.
:::anota
$$24+\frac{\n{1}{6}^2}{2\cdot\n{2}{4}}=28.5$$
1 arriba | muchos temas de una sola persona suben la cuenta
2 abajo | muchos de dos la bajan
:::
**Faltan por lo menos 4 o 5 temas.** Se tiene, como mucho, el 84 % de los que hay. La fórmula completa multiplica lo que se suma por $\frac{19}{20}$, por ser 20 entrevistas, y da 28.3.

¿Vale la pena seguir? Si lo que falta es raro y el estudio busca lo común, no. Si se buscan riesgos, un tema raro puede ser el más importante.

## Problemas
### Mínimo de tipos
En una revisión de expedientes salieron 15 tipos de error. De ellos, 8 aparecieron en un solo expediente y 4, en dos. ¿Cuántos tipos hay, por lo menos?
:::respuesta 23
Correcto. Falta más de un tercio.
:::
:::si 16
Olvidaste elevar el 8 al cuadrado.
:::
:::si 31
Falta dividir entre 2.
:::
:::pista
$8^2$ entre el doble de 4.
:::
:::solución
$$15+\frac{8^2}{2\cdot4}=23$$
:::
### Probabilidad de algo nuevo
Hay 200 menciones en total. De los temas, 12 los dijo una sola persona, una vez cada uno. ¿Qué probabilidad hay, en porcentaje, de que la próxima mención sea un tema nuevo?
:::respuesta 6
Correcto. Es una estimación.
:::
:::si 94
Es la parte que ya se conoce.
:::
:::si 12
Es la cantidad de temas. Falta dividir entre las menciones.
:::
:::pista
12 de 200.
:::
:::solución
$$\frac{12}{200}=6\,\%$$
:::
### Temas partidos
Dos personas codifican. Una junta "falta de agua" y "agua sucia". La otra los separa, y a ella le salen muchos temas dichos una sola vez. ¿Qué pasa con la estimación?
:::opciones
- Sube, sin que haya más temas en la realidad :: Correcto. Los temas de una sola persona pesan al cuadrado. Primero se acuerda qué cuenta como un tema.
- No cambia, porque los datos son los mismos :: Cambia lo que se cuenta, y eso entra en la fórmula.
- Baja, porque hay más detalle :: Más temas de una sola persona hacen subir la cuenta.
:::
:::pista
¿Qué número crece al separar?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Se quiere el número exacto.** Es un mínimo. Si hay muchos temas muy raros, el total puede ser bastante mayor.
- **No hay ninguno dicho por dos.** La división no se puede hacer. Se usa $\frac{a(a-1)}{2}$ en lugar de la fracción.
- **La muestra deja fuera a un grupo.** Lo que solo sabe ese grupo no avisa de ninguna manera.
- **Se sugirieron temas.** Si la guía los nombra, dejan de salir por su cuenta.

## En R
```r
minimo <- function(t, a, b, n = Inf) t + ifelse(is.finite(n), (n - 1) / n, 1) * a^2 / (2 * b)
round(c(minimo(24, 6, 4), minimo(24, 6, 4, n = 20), 24 / minimo(24, 6, 4)), 2)   # 28.50 28.27 0.84
c(minimo(15, 8, 4), 100 * 12 / 200, 100 * 6 / 120)                              # 23 6 5
```

## Para el informe
:::anota
"En 20 entrevistas salieron 24 temas. {1:Seis los mencionó una sola persona}, {2:así que quedarían al menos cuatro sin aparecer}. {3:La cuenta viene de la ecología}."
1 arriba | el aviso
2 abajo | un mínimo
3 abajo | de dónde se tomó
:::

## Dónde leerlo
- <a href="https://gwern.net/doc/statistics/order/capture/2017-chao.pdf" target="_blank" rel="noreferrer">Chao y otros (2017)</a>, abierto y en inglés. La fórmula completa, de dónde sale y un ejemplo con aves.
