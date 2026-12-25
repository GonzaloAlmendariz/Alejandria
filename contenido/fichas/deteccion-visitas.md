---
en: occupancy, imperfect detection
simbolos: [p, K]
alias: [detección imperfecta, ocupación, probabilidad de detección, occupancy, imperfect detection, falsos ausentes, visitas repetidas a un lugar]
preguntas: ["Fui y no vi nada. ¿Quiere decir que no hay?", "¿Cuántas veces visito cada lugar?"]
respuesta: "No ver algo en una visita no prueba que falte. Al volver varias veces se sabe qué tan fácil es verlo, y se corrige el resultado."
formula: |
  $$\text{real}=\frac{\n{1}{\text{vistos}}}{1-\n{2}{(1-p)^K}}$$
  1 arriba | parte de los lugares donde se vio
  2 abajo | no verlo en ninguna de las $K$ visitas
  lee | la parte donde se vio, dividida entre la probabilidad de verlo al menos una vez donde sí está.
figura: deteccion-visitas
confunde:
  - [visitas-contacto, "**\"Si no se vio en dos visitas, no está.\"** Es falso si es difícil de ver. En la otra ficha se vuelve a una casa para hallar a alguien que se sabe que vive ahí. Aquí no se sabe si hay algo que hallar."]
---
## La idea
Un equipo visita 100 talleres para saber en cuántos trabajan niños. En 60 los ve. **¿En los otros 40 no hay?** Puede que ese día no estuvieran, o que los hicieran salir.

**La salida es volver.** Si en los talleres donde sí hay niños se los ve en la mitad de las visitas, con dos visitas se los ve en 3 de cada 4. Uno de cada 4 queda como "no hay" por error.

**¿De dónde sale ese "la mitad"?** De las mismas visitas. Entre los lugares donde se vio algo alguna vez, se mira qué tan seguido se repite. Si se ve siempre en las dos, es fácil de ver. Si se ve una y otra no, es difícil.

**Un caso real.** Con sapos en 32 lagunas de Estados Unidos, la corrección subió la parte de lagunas con sapos en 44 %, hasta **0.49**. Con otra especie, más ruidosa, casi no cambió: de 0.83 a 0.85.

**Sirve igual** para ratas en mercados, venta de productos prohibidos, fugas de agua o carteles que alguien quita.

## Un ejemplo resuelto
Son datos inventados. Se vieron niños en 60 de 100 talleres. La probabilidad de verlos en una visita, donde sí hay, es 0.5. Fueron 2 visitas:
:::anota
$$1-(1-0.5)^{\n{1}{2}}=0.75$$
1 arriba | dos oportunidades de verlos
:::
$$\frac{60}{0.75}=80$$
**Hay niños trabajando en cerca de 80 de los 100 talleres.** En 20 estaban y nadie los vio.

**Con cuatro visitas** se los vería en el 94 % de los talleres donde hay, y la corrección casi no haría falta.

## Problemas
### Lugares con ratas
Se vieron rastros de ratas en el 48 % de los mercados, con 2 visitas. Donde hay ratas, se ven en una visita con probabilidad 0.4. ¿En qué porcentaje de los mercados hay?
:::respuesta 75 %
Correcto.
:::
:::si 60
Sumaste 0.4 dos veces. Se cuenta doble cuando se ven en las dos visitas.
:::
:::si 120
Usaste una sola visita, y salió más de 100. Con dos hay más oportunidad de verlas.
:::
:::pista
No verlas en ninguna es $0.6\cdot0.6$.
:::
:::solución
$$\frac{48}{1-0.6^2}=\frac{48}{0.64}=75$$
:::
### Dos años, dos equipos
En 2024 se vio venta de licor a menores en el 30 % de las tiendas y en 2025, en el 45 %. En 2025 fueron cuatro visitas en vez de una. ¿Creció?
:::opciones
- No se sabe hasta corregir cada año por sus visitas :: Correcto. Con más visitas se ve más, aunque haya lo mismo.
- Sí, 15 puntos :: Parte de esos puntos los pusieron las visitas.
- No, bajó :: Tampoco se puede decir sin la corrección.
:::
:::pista
¿Qué pasa con lo que se ve cuando se mira más veces?
:::
:::solución
La primera.
:::
### Una sola visita
Se fue una vez a cada lugar y se vio en el 20 %. ¿Se puede corregir?
:::opciones
- No con esos datos: hace falta volver a algunos lugares :: Correcto. Con una visita, "hay poco" y "hay mucho y no se ve" dan la misma cifra. Basta con volver a una parte, por sorteo.
- Sí, se divide entre 0.5 :: Ese número hay que medirlo.
- No hace falta :: Solo si es imposible no verlo.
:::
:::pista
¿De dónde sale la probabilidad de verlo?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Aparece y desaparece entre visitas.** La cuenta supone que está o no está durante todo el estudio. Las visitas van cerca en el tiempo.
- **Se avisan entre ellos.** Si después de la primera visita esconden todo, la segunda no tiene la misma oportunidad.
- **Se ve algo que no es.** La corrección supone que lo visto es cierto. Confundir a un hijo de visita con un trabajador la rompe.
- **Hay lugares donde se ve fácil y otros donde no.** Una sola probabilidad deja corta la corrección.

## En R
```r
real <- function(visto, p, K) visto / (1 - (1 - p)^K)
c(real(60, .5, 2), real(48, .4, 2), 1 - .5^4)      # 80.0000 75.0000 0.9375
```

## Para el informe
:::anota
"Se vio trabajo de niños en {1:60 de 100 talleres, con dos visitas a cada uno}. {2:Donde hay, se ve en la mitad de las visitas}. {3:Corregido, serían cerca de 80}."
1 arriba | lo que se vio, con las visitas
2 abajo | qué tan fácil es verlo
3 abajo | lo estimado, aparte de lo visto
:::

## Dónde leerlo
- <a href="https://www.usgs.gov/publications/estimating-site-occupancy-rates-when-detection-probabilities-are-less-one" target="_blank" rel="noreferrer">MacKenzie y otros (2002)</a>, resumen abierto y en inglés. Los sapos y el método.
