---
en: structural break test, unknown change point
simbolos: []
alias: [quiebre estructural, structural break, prueba de Chow, Chow test, punto de cambio, change point, CUSUM, fecha del quiebre]
preguntas: ["La serie parece haber cambiado en marzo. ¿Es real?", "¿Cómo encuentro la fecha en que cambió?"]
respuesta: "Si la fecha viene de afuera, se comparan el antes y el después. Si se elige mirando la serie, el azar gana seguido y hay que exigir mucho más."
formula: |
  $$t=\frac{\n{1}{100-94}}{\n{2}{8\sqrt{\frac1{20}+\frac1{20}}}}=2.4$$
  1 arriba | promedio antes menos promedio después
  2 abajo | error de esa diferencia
  lee | cien menos noventa y cuatro, entre ocho por la raíz de un veinteavo más un veinteavo, es dos punto cuatro.
figura: quiebre-serie
confunde:
  - [series-interrumpidas, "Allí la fecha del programa se conoce y se mide su efecto. Aquí no se sabe si hubo un cambio, ni cuándo."]
  - [cambio-pregunta, "Un salto puede venir de cambiar el cuestionario. Es lo primero que se descarta."]
---
## La idea
Una serie mensual de visitas baja a partir de cierto mes. ¿Cambió algo o es el vaivén de siempre?

**Todo depende de cómo se eligió la fecha.**
- **Viene de afuera:** en marzo cambió el horario. Se comparan los meses de antes con los de después, como dos grupos cualquiera.
- **Se eligió mirando:** se probó mes por mes y se quedó el del salto más grande. Eso es hacer muchas pruebas y mostrar la mejor.

En una serie de 40 meses donde no cambió nada, buscar el mejor corte da un resultado "significativo" una de cada tres veces.
:::anota
$$\n{1}{2.0}\;\longrightarrow\;\n{2}{3.0}$$
1 abajo | límite con la fecha conocida
2 arriba | límite si la fecha se buscó
:::

Ese límite de 3 vale para unos 40 meses y un cambio de nivel. Los programas calculan el que corresponde a cada caso.

## Un ejemplo resuelto
Veinte meses promedian 100 visitas y los veinte siguientes, 94. La desviación de un mes a otro es 8. El valor de la comparación es 2.4.

| Cómo se eligió el mes 20 | Límite | Conclusión |
|:--|--:|:--|
| Ese mes cambió el horario | 2.0 | Hay un cambio |
| Era el corte con mayor salto | 3.0 | Puede ser azar |

**Los mismos números, dos conclusiones.** Lo que cambia es cuántas oportunidades tuvo el azar.

**La fecha encontrada también tiene margen.** Aunque el cambio sea real, el mejor corte cae muchas veces varios meses antes o después. Decir "ocurrió en agosto" pide un intervalo de fechas.

## Problemas
### Fecha conocida
Treinta meses promedian 50 y los treinta siguientes, 55. La desviación mensual es 10. ¿Cuánto vale la comparación?
:::respuesta 1.94 0.01
Correcto. Queda justo debajo de 2.
:::
:::si 0.5
Dividiste entre la desviación de un mes. Falta el error de los dos promedios.
:::
:::si 2.74
Usaste el error de un solo promedio. Los dos son inciertos.
:::
:::pista
$5\big/\bigl(10\sqrt{2/30}\bigr)$.
:::
:::solución
$10\sqrt{2/30}=2.58$, y $5/2.58=1.94$.
:::
### Doscientas series
Un tablero sigue 200 indicadores de 40 meses. En ninguno cambió nada. Para cada uno se busca el mejor corte y se usa el límite de 2. ¿Cuántos quiebres falsos se esperan, si ocurre 33 % de las veces?
:::respuesta 66 1
Correcto.
:::
:::si 10
Ese es el 5 % de siempre, que solo vale con la fecha conocida.
:::
:::pista
$200\cdot0.33$.
:::
:::solución
Unos 66 avisos falsos. Un tablero así cansa a quien lo lee, y al poco tiempo nadie lo mira.
:::
### Salto con el cuestionario nuevo
El mejor corte está en enero de 2024, con un valor de 6. Ese mes se cambió la empresa de campo y el orden de las preguntas. ¿Qué se informa?
:::opciones
- Que hay un quiebre que coincide con el cambio de medición, y no se puede separar :: Correcto. El salto es real en los datos. De qué viene, no se sabe.
- Que la opinión cambió en enero :: Puede ser la pregunta y no la opinión.
- Nada, porque la fecha se buscó :: Con un valor de 6 pasa cualquier límite. El problema es la causa.
:::
:::pista
¿Qué más cambió ese mes?
:::
:::solución
Se muestra la serie con un corte visible y no se comparan niveles de antes y de después. Si se aplicaron las dos versiones a la vez, se puede calcular un [[cambio-base|empalme]].
:::

## Cuándo no vale
- **Si cada mes se parece al anterior,** el error de los promedios es mayor y todo parece un quiebre. Primero se mira la [[autocorrelacion]].
- **Si hay tendencia o estación del año,** un corte entre verano e invierno "encuentra" un cambio. Se quitan antes: [[descomposicion-serie]].
- **Un cambio gradual** no tiene fecha. Un corte lo parte en cualquier lugar.
- **Cerca de los extremos** no se busca: con tres meses de un lado, cualquier cosa parece un salto.

## En R
```r
maximo <- function(x, n = length(x)) max(sapply(6:(n - 6), function(m)
  abs(t.test(x[1:m], x[(m + 1):n], var.equal = TRUE)$statistic)))
set.seed(1)
v <- replicate(1000, maximo(rnorm(40)))     # series donde no cambio nada
round(100 * mean(v > 2.02))                 # cerca de 33 de cada 100 dan una alarma falsa
round(quantile(v, 0.95), 1)                 # cerca de 3: el limite si la fecha se busco
```

## Para el informe
"Se buscó el mes de mayor cambio entre los 40. El salto encontrado no supera lo que se vería por azar en una serie estable, así que no se informa un quiebre."

## Dónde leerlo
Un <a href="https://www.liverpool.ac.uk/media/livacuk/schoolofmanagement/research/economics/Structural-Change-and-the-Problem-of-Phantom-Break-Locations.pdf" target="_blank" rel="noreferrer">estudio de la universidad de Liverpool</a> muestra que detectar un quiebre es mucho más fácil que acertar su fecha. En inglés.
