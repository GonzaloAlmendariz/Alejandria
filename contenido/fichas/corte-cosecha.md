---
en: crop cutting
simbolos: []
alias: [corte de cosecha, corte de cuadros, cuadro de cosecha, crop cut, crop cutting, rendimiento de un cultivo]
preguntas: ["¿Cómo mido cuánto rinde una chacra?", "¿Le creo al agricultor o corto un cuadro?"]
respuesta: "Se marca un cuadro al azar dentro de la parcela, se cosecha y se pesa. Un cuadro chico exagera, porque entran plantas del borde que no le tocan."
formula: |
  $$\text{se cuenta}=\left(\frac{\n{1}{l}+2\,\n{2}{d}}{\n{1}{l}}\right)^2$$
  1 abajo | lado del cuadro
  2 arriba | lo que se pasa el corte en cada borde
  lee | el lado más dos veces lo que se pasa, entre el lado, todo al cuadrado. Uno es lo correcto.
figura: corte-cosecha
confunde:
  - [medir-parcela, "**\"Pesar un cuadro es más exacto que preguntar.\"** Es falso como regla: el cuadro suele exagerar. En la otra ficha el problema es la superficie. Aquí es la cosecha."]
---
## La idea
Preguntar cuánto se cosechó depende de la memoria. La otra manera es medir: se elige un punto al azar, se marca un cuadro con estacas, se corta todo lo que hay dentro y se pesa. Los kilos por metro cuadrado se llevan a la hectárea multiplicando por 10 000.

**Parece lo más exacto, y suele exagerar.** Una revisión de estudios dice que lo usual es cerca de 30 % de más. Las causas:

- **Plantas del borde.** Ante la duda, se corta. Pesa mucho en cuadros chicos.
- **Lugar escogido.** Quien va al campo evita los huecos sin darse cuenta.
- **Cosecha perfecta.** El equipo recoge hasta el último grano. El agricultor pierde una parte.

**La memoria no siempre es peor.** En un estudio de cinco países de África, lo declarado al terminar la cosecha se alejó 3 % en conjunto del peso de toda la parcela. En Uganda pasó lo contrario: lo declarado fue más del doble, y el cuadro quedó a 10 %. Depende del cultivo, del tiempo que pasó y de para qué cree la gente que se pregunta.

**Un cuadro grande ayuda.** Si se cuela una planta en cada borde, en un cuadro de 5 metros pesa poco.

## Un ejemplo resuelto
Son datos inventados. El cuadro mide 1 metro de lado y el corte se pasa 5 centímetros en cada borde.
:::anota
$$\left(\frac{1+2\cdot\n{1}{0.05}}{\n{2}{1}}\right)^2=1.21$$
1 arriba | 5 centímetros
2 abajo | un cuadro chico
:::
**Se cuenta 21 % de más.** Con un cuadro de 5 metros y el mismo descuido, 4 %.

Si del cuadro de 5 por 5 salen 10 kilos, el rendimiento es $\frac{10}{25}\cdot10\,000=4000$ kilos por hectárea.

## Problemas
### Kilos por hectárea
En un cuadro de 4 por 4 metros se cosechan 4.8 kilos de maíz. ¿Cuántos kilos por hectárea son?
:::respuesta 3000
Correcto.
:::
:::si 12000
Dividiste entre el lado. La superficie es 16 metros cuadrados.
:::
:::si 300
Una hectárea tiene 10 000 metros cuadrados, y no 1000.
:::
:::pista
Primero, kilos por metro cuadrado: 4.8 entre 16.
:::
:::solución
$$\frac{4.8}{16}\cdot10\,000=3000$$
:::
### Exageración por el borde
Un cuadro de 2 metros se corta pasándose 10 centímetros en cada borde. ¿Cuánto por ciento de más se cuenta?
:::respuesta 21
Correcto. Es lo mismo que 5 centímetros en un cuadro de un metro.
:::
:::si 10
Falta elevar al cuadrado: se pasa en los dos sentidos.
:::
:::si 10.25
Contaste un solo borde. El corte se pasa a los dos lados.
:::
:::pista
El lado que se cortó mide 2.20.
:::
:::solución
$$\left(\frac{2.20}{2}\right)^2=1.21$$
:::
### Lugar del cuadro
El encuestador pone el cuadro "en una parte representativa". ¿Qué conviene?
:::opciones
- Sortear cuántos pasos se camina a lo largo y a lo ancho :: Correcto. Si toca un hueco sin plantas, se corta igual. Los huecos son parte de la parcela.
- Ponerlo en el centro, que es más parejo :: Los bordes rinden menos y también se siembran.
- Dejar que el agricultor escoja :: Mostraría lo mejor, o lo peor si espera ayuda.
:::
:::pista
¿Quién decide que una parte es representativa?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Se cosecha de a pocos.** La yuca, el plátano o las hortalizas no salen en un solo día. Se usa un cuaderno donde la familia anota cada vez.
- **Hay varios cultivos en la misma parcela.** Se decide antes a cuál se le asigna la tierra.
- **La parcela es muy chica.** Por debajo de media hectárea, cosechar todo puede tomar lo mismo que dos o tres cuadros.
- **Se quiere lo que llegó a la casa.** El cuadro mide lo que dio la planta. Faltan las pérdidas.

## En R
```r
borde <- function(l, d) ((l + 2 * d) / l)^2
round(c(borde(1, .05), borde(5, .05), borde(2, .10)), 4)      # 1.2100 1.0404 1.2100
c(10 / 25, 4.8 / 16) * 10000                                  # 4000 3000
```

## Para el informe
:::anota
"El rendimiento se midió con {1:dos cuadros de 5 por 5 metros por parcela, en puntos sorteados}. Fue de 4000 kilos por hectárea. {2:Este método suele dar cifras más altas que la cosecha real}."
1 arriba | tamaño y lugar
2 abajo | hacia dónde se equivoca
:::

## Dónde leerlo
- <a href="https://cgspace.cgiar.org/server/api/core/bitstreams/2a58d2d6-e10e-4050-b3ef-ee0dd92bd5e0/content" target="_blank" rel="noreferrer">Fermont y Benson (2011)</a>, abierto y en inglés. Revisión de las maneras de medir, con cuánto se aleja cada una.
- <a href="https://openknowledge.worldbank.org/bitstreams/92b35d22-739b-54c1-8a0a-1f27964145f6/download" target="_blank" rel="noreferrer">Desiere y Jolliffe (2017)</a>, abierto y en inglés. Declarado, cuadro y parcela completa. De ahí salen las cifras de Uganda.
