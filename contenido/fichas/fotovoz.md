---
en: photovoice
simbolos: []
alias: [fotovoz, foto voz, photovoice, fotografía participativa, fotos de la comunidad, investigación con fotos]
preguntas: ["¿Cómo se usan fotos en un estudio cualitativo?", "¿Qué es fotovoz?"]
respuesta: "La gente toma fotos de su vida sobre una pregunta, elige unas pocas y las conversa en grupo. Lo que se analiza es la conversación."
formula: |
  $$\text{sesiones}=\frac{\n{1}{k}\cdot\n{2}{f}\cdot\n{3}{t}}{\n{4}{T}}$$
  1 arriba | personas
  2 arriba | fotos que elige cada una
  3 arriba | minutos para conversar cada foto
  4 abajo | minutos útiles de una sesión
  lee | personas por fotos por minutos de cada foto, entre lo que dura una sesión.
figura: fotovoz
confunde:
  - [entrevista-profunda, "**\"El investigador interpreta las fotos.\"** Es falso: las explica quien las tomó. En una entrevista el tema lo pone la guía. Aquí la persona llega con lo que quiso mostrar."]
---
## La idea
"¿Qué hace difícil llegar al colegio?" Una niña trae la foto de un puente sin baranda. **Nadie del equipo habría preguntado por el puente.**

1. **Preparar.** Cómo usar la cámara, qué no fotografiar y cómo pedir permiso.
2. **Tomar fotos** durante una o dos semanas, con una pregunta clara.
3. **Elegir.** Cada persona trae dos o tres.
4. **Conversar en grupo.** Qué se ve, qué está pasando, cómo se relaciona con nuestra vida, por qué ocurre y qué se puede hacer.
5. **Mostrar** a quien puede decidir: el municipio, la escuela.

**Con más participación, más pasa después.** Una revisión juntó 37 trabajos y midió cuánto decidía la comunidad en cada uno. Se llegó a alguna acción en 2 de 11 proyectos con poca participación, y en 9 de 10 con mucha. El proyecto típico duró tres meses y tuvo 13 personas.

**Con cuidado:** los proyectos con mucha participación también duraron más y venían de grupos que ya trabajaban juntos. La comparación no prueba que la participación sola lo logre.

**Las reglas de las fotos:**

- Nadie sale con la cara visible sin su permiso, y un niño necesita también el de quien lo cuida.
- No se fotografía nada ilegal ni lugares peligrosos.
- Las fotos son de quien las tomó. Puede retirarlas cuando quiera.

## Un ejemplo resuelto
Son datos inventados. Doce personas traen 3 fotos cada una y cada foto se conversa 8 minutos. Una sesión tiene 90 minutos útiles.
:::anota
$$\frac{12\cdot3\cdot8}{90}=\frac{288}{90}=\n{1}{3.2}$$
1 abajo | hacen falta 4 sesiones
:::
**Con 2 fotos por persona bastan 192 minutos,** algo más de 2 sesiones: 3. Se decide antes de repartir las cámaras. Si no, las fotos quedan sin conversar, y sin conversación son solo fotos.

## Problemas
### Sesiones necesarias
Diez personas eligen 2 fotos cada una y cada foto se conversa 9 minutos. Las sesiones tienen 60 minutos útiles. ¿Cuántas hacen falta?
:::respuesta 3
Correcto.
:::
:::si 1.5
Contaste una foto por persona. Son dos.
:::
:::si 180
Son los minutos en total. Falta repartirlos en sesiones.
:::
:::pista
Son $10\cdot2\cdot9$ minutos.
:::
:::solución
$$\frac{10\cdot2\cdot9}{60}=3$$
:::
### Proyectos que llegan a una acción
En la revisión llegaron a una acción 2 de 11 proyectos con poca participación, 14 de 16 con participación media y 9 de 10 con mucha. ¿Qué porcentaje llegó, entre todos?
:::respuesta 67.6 % 0.1
Correcto.
:::
:::si 65.2
Promediaste los tres porcentajes. Los grupos no son del mismo tamaño.
:::
:::si 88.5
Dejaste fuera a los 11 de poca participación.
:::
:::pista
Suma los que llegaron y suma los proyectos.
:::
:::solución
$$\frac{2+14+9}{11+16+10}=\frac{25}{37}$$
:::
### La foto de la vecina
Una participante trae la mejor foto del grupo: su vecina, golpeada, con la cara visible. No le pidió permiso. ¿Qué se hace?
:::opciones
- No se muestra ni se guarda, se habla del tema y se ve si la vecina necesita ayuda :: Correcto. Mostrarla puede ponerla en peligro. Se puede contar lo que pasa con otra imagen, y el equipo tiene lista una red de ayuda.
- Se muestra tapándole los ojos :: En un barrio la reconocen por la ropa y la puerta.
- Se muestra, porque el tema es importante :: El tema lo es. Ella no decidió ser el ejemplo.
:::
:::pista
¿Quién puede reconocerla?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Se quiere saber cuántos.** Son pocas personas y eligen qué mostrar.
- **No hay a quién mostrarle el resultado.** Se crea una expectativa que nadie va a cumplir. Se busca antes a quien decide.
- **El tema no se puede fotografiar.** El miedo o una deuda no salen en una foto. A veces se resuelve con un símbolo, y otras conviene una entrevista.
- **No hay tiempo de conversar.** Un concurso de fotos es otra cosa.

## En R
```r
minutos <- c(tres = 12 * 3 * 8, dos = 12 * 2 * 8)
rbind(minutos, sesiones = ceiling(minutos / 90))        # 288 192; 4 3
c(10 * 2 * 9 / 60, 100 * (2 + 14 + 9) / 37)             # 3.00000 67.56757
```

## Para el informe
:::anota
"Doce vecinos {1:tomaron fotos durante dos semanas y eligieron tres cada uno}. {2:Las explicaciones que siguen son suyas, de cuatro sesiones de grupo}. {3:Las fotos se publican con permiso escrito}."
1 arriba | quién tomó y quién eligió
2 abajo | lo que se analizó
3 abajo | el permiso
:::

## Dónde leerlo
- <a href="https://strive.lshtm.ac.uk/sites/strive.lshtm.ac.uk/files/photovoice%20lit%20review%5B1%5D.pdf" target="_blank" rel="noreferrer">Catalani y Minkler (2010)</a>, abierto y en inglés. La revisión de 37 trabajos.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10776538/" target="_blank" rel="noreferrer">Ng y otros (2023)</a>, abierto y en inglés. Los problemas éticos en 25 estudios y qué se hizo con cada uno.
