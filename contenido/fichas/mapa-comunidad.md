---
en: participatory mapping, community mapping
simbolos: []
alias: [mapa participativo, cartografía social, mapeo comunitario, mapa parlante, croquis del barrio, participatory mapping, community mapping]
preguntas: ["¿Cómo se hace un mapa con la comunidad?", "¿Cuánta gente vive en un barrio que no sale en el censo?"]
respuesta: "La gente dibuja su lugar y marca lo que importa. Muestra lo que ningún plano tiene, y ayuda a contar casas cuando el censo ya es viejo."
formula: |
  $$\text{personas}=\n{1}{C}\cdot\n{2}{a}\cdot\n{3}{v}$$
  1 abajo | construcciones que se ven
  2 arriba | parte en la que vive alguien
  3 abajo | personas por casa habitada
  lee | las construcciones, por la parte habitada, por las personas en cada una.
figura: mapa-comunidad
confunde:
  - [segmentos, "**\"Con la imagen de satélite ya no hace falta la gente.\"** Es falso: la imagen no dice si es casa, depósito o iglesia. En la otra ficha se reparte una manzana para sortear. Aquí se averigua qué hay y quién vive."]
---
## La idea
Un papel grande en el piso, o una imagen impresa. Un grupo dibuja los caminos, las casas, el agua. Después marca: dónde se junta la gente, por dónde nadie pasa de noche, hasta dónde llega el camión de basura.

**Sirve para tres cosas distintas:**

- **Conocer el lugar** antes de una encuesta: límites, accesos, a quién avisar.
- **Entenderlo.** Mientras dibujan, discuten. Esa conversación se anota.
- **Contar,** cuando no hay plano ni censo reciente.

**Se hace con grupos separados.** Mujeres, hombres, jóvenes, y los de la parte alta. Marcan cosas distintas, y ahí está el hallazgo.

**Un caso real.** En dos barrios de Bo, en Sierra Leona, se contaron los techos en una imagen: 316 y 260. Con los vecinos se recorrió todo: eran viviendas **197 y 130**. En cada casa vivían unas 19 personas de varios hogares. En el primer barrio salieron 3894 habitantes. Con el mapa y el censo se calculaban unos 2000.

**Para ubicar una casa sirve, con margen.** En Filipinas, pacientes de un centro de salud señalaron su casa en una tableta con lugares conocidos. La mitad quedó a menos de 116 metros. En Indonesia, a menos de 493.

## Un ejemplo resuelto
Son datos inventados. En la imagen de un asentamiento se ven 240 construcciones. Con los vecinos se revisa una parte: en el 75 % vive alguien, con 4.5 personas por casa.
:::anota
$$240\cdot\n{1}{0.75}\cdot4.5=810$$
1 abajo | lo que la imagen no sabía
:::
**Son unas 810 personas.** Contar todos los techos como casas daría 1080.

## Problemas
### Habitantes de un barrio
Se ven 400 techos. En el 60 % vive alguien y hay 5 personas por casa habitada. ¿Cuántas personas viven ahí?
:::respuesta 1200
Correcto.
:::
:::si 2000
Contaste todos los techos como casas.
:::
:::si 240
Son las casas habitadas. Falta contar a la gente.
:::
:::pista
Primero, cuántos techos son casas.
:::
:::solución
$$400\cdot0.60\cdot5=1200$$
:::
### Lugares inseguros
Las mujeres marcaron 17 lugares inseguros y los hombres, 14. En 9 coincidieron. ¿Cuántos lugares distintos hay marcados?
:::respuesta 22
Correcto. Ocho los vieron solo ellas.
:::
:::si 31
Contaste dos veces los 9 en que coinciden.
:::
:::si 9
Son solo los que marcaron los dos grupos.
:::
:::pista
A la suma se le quitan los repetidos.
:::
:::solución
$$17+14-9=22$$
:::
### Quién dibuja
El mapa lo hizo la junta directiva, seis hombres mayores. No sale el camino al río ni la casa donde se dejan a los niños. ¿Qué se hace?
:::opciones
- Repetirlo con mujeres y jóvenes, y comparar :: Correcto. El mapa de la junta también sirve: dice qué le importa a quien dirige. La diferencia entre mapas es parte del resultado.
- Agregar lo que falta según el equipo :: El equipo no sabe qué más falta.
- Usarlo, porque lo aprobó la comunidad :: Lo aprobaron seis personas parecidas.
:::
:::pista
¿Quién va al río y quién cuida niños?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **El mapa puede hacer daño.** Si marca dónde viven personas sin papeles o dónde hay minería ilegal, alguien lo puede usar en su contra. Se decide con ellos qué se dibuja y quién se lo queda.
- **Hacen falta medidas exactas.** Para un título de propiedad se mide en el terreno.
- **Se pregunta de memoria por un lugar grande.** Cada uno conoce su parte. Se hace por sectores.
- **El dibujo se lo lleva el equipo.** Se deja una copia. Es de ellos.

## En R
```r
c(ejemplo = 240 * .75 * 4.5, todos = 240 * 4.5)                 # 810 1080
round(c(viviendas = 197 / 316, por_casa = 3894 / 197), 2)       # 0.62 19.77
c(400 * .60 * 5, 17 + 14 - 9)                                   # 1200 22
```

## Para el informe
:::anota
"{1:Tres grupos dibujaron el barrio por separado: mujeres, hombres y jóvenes}. {2:De 22 lugares inseguros, 8 los marcaron solo ellas}. {3:Los grupos decidieron no publicar dos}."
1 arriba | quiénes, y por separado
2 abajo | la diferencia es el resultado
3 abajo | el mapa es de ellos
:::

## Dónde leerlo
- <a href="https://link.springer.com/content/pdf/10.1186/1476-072X-9-56.pdf" target="_blank" rel="noreferrer">Ansumana y otros (2010)</a>, abierto y en inglés. El mapa de Bo, con techos, casas y habitantes.
- <a href="https://ij-healthgeographics.biomedcentral.com/track/pdf/10.1186/s12942-018-0141-0" target="_blank" rel="noreferrer">Fornace y otros (2018)</a>, abierto y en inglés. Qué tan cerca señala la gente su casa.
