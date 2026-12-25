---
en: value of travel time savings
simbolos: ["v", "a"]
alias: [valor del tiempo, valor social del tiempo, ahorro de tiempo, value of time, tiempo de viaje, costo de esperar]
preguntas: ["¿Cuánto vale una hora ahorrada?", "¿Cómo pongo en soles el tiempo que ahorra una obra o un trámite?"]
respuesta: "Una hora de trabajo se valora con lo que se produce en ella; una hora libre, con una parte de eso. El valor promedio depende de cuántos viajan por trabajo."
formula: |
  $$\text{valor de una hora}=\n{1}{v}\cdot(\n{2}{a}+\n{3}{0.3\,(1-a)})$$
  1 abajo | valor de una hora de trabajo
  2 arriba | parte que viaja por trabajo
  3 abajo | los demás, a 30 % de ese valor
  lee | el valor de una hora es el de una hora de trabajo, por la parte que viaja por trabajo más tres décimos del resto.
figura: valor-tiempo
confunde:
  - [uso-tiempo, "**\"Toda hora ahorrada vale un sueldo por hora.\"** Es falso. La mayoría de los viajes no son por trabajo, y esas horas se valoran en menos."]
  - [costo-tramite, "Usa este valor para saber cuánto cuesta un trámite a quien lo hace."]
---
## La idea
Muchas obras y trámites tienen un solo beneficio grande: la gente pierde menos tiempo. Para compararlo con el costo hay que ponerlo en soles.

**La hora de trabajo** se valora por lo que se deja de producir. **La hora libre** también vale, y se estima mirando cuánto paga la gente por llegar antes.

El Ministerio de Economía del Perú fija estos valores:

| Motivo del viaje | Soles por hora |
|:--|--:|
| Trabajo, zona urbana | 6.81 |
| Trabajo, zona rural | 4.56 |
| Otro motivo, adultos | 30 % del valor de trabajo |
| Otro motivo, menores | 15 % del valor de trabajo |

Para transporte hay además valores por región y tipo de vehículo.

En la cuenta, $v$ es el valor de la hora de trabajo y $a$, la parte de los viajes que es por trabajo.

## Un ejemplo resuelto
Una avenida ahorra 15 minutos a 2000 pasajeros adultos al día. El 40 % viaja por trabajo.
:::anota
$$\n{1}{6.81}\cdot(\n{2}{0.4}+\n{3}{0.3\cdot0.6})=3.95$$
1 abajo | hora de trabajo, urbana
2 arriba | cuatro de cada diez
3 abajo | los otros seis, a 30 %
:::
Son 500 horas al día, 182 500 al año. A 3.95 soles, unos 721 000 soles al año.

Con el valor de trabajo para todos saldrían 1.24 millones, 72 % de más. Es un error frecuente, y basta para que una obra que no conviene parezca buena.

## Problemas
### Horas libres
Un proyecto ahorra 1000 horas al año a adultos que viajan por motivos distintos del trabajo. La hora de trabajo vale 6 soles. ¿Cuántos soles vale el ahorro?
:::respuesta 1800
Correcto.
:::
:::si 6000
Es el valor si todos viajaran por trabajo.
:::
:::si 900
Usaste 15 %, que es para menores.
:::
:::pista
Es 30 % del valor de trabajo.
:::
:::solución
$1000\cdot6\cdot0.3=1800$.
:::
### Trámite más corto
Un trámite baja media hora para 400 personas al día, 250 días al año. La hora vale 2 soles. ¿Cuántos soles se ahorran al año?
:::respuesta 100000
Correcto.
:::
:::si 200000
Contaste una hora completa. El ahorro es media.
:::
:::si 400
Es el ahorro de un solo día.
:::
:::pista
¿Cuántas horas se ahorran en un día?
:::
:::solución
$400\cdot0.5=200$ horas al día, $50\,000$ al año, a 2 soles.
:::
### Sueldos de cada zona
Un consultor propone valorar la hora con el sueldo de cada barrio. ¿Qué pasaría?
:::opciones
- Las obras irían a los barrios de sueldos altos :: Correcto. El mismo minuto valdría más ahí. Por eso se usa un valor igual para todos.
- Nada, porque el promedio de la ciudad es el mismo :: El promedio no cambia. El orden de los proyectos, sí.
- Las obras irían a los barrios más pobres :: Es al revés: ahí la hora valdría menos.
:::
:::pista
¿Dónde saldría más grande el beneficio?
:::
:::solución
La primera. Usar un solo valor es una decisión sobre equidad, y se dice en el informe.
:::

## Cuándo no vale
- **Con ahorros de uno o dos minutos** por persona, sumados sobre millones, el total es grande y es discutible que alguien lo aproveche.
- **Esperar cansa más que viajar.** Una hora de pie en una cola suele valorarse más que una sentado.
- **Si el tiempo se vuelve a perder,** por ejemplo porque la avenida nueva se llena, el ahorro dura poco.

## Para el informe
:::anota
"El ahorro equivale a 721 000 soles al año, {1:con los valores del Anexo 11} y {2:un 40 % de viajes por trabajo, según la encuesta de origen y destino}."
1 arriba | de dónde sale el valor
2 abajo | el dato que más mueve el resultado
:::

## Dónde leerlo
- MEF, <a href="https://www.mef.gob.pe/contenidos/inv_publica/anexos/anexo11_directiva001_2019EF6301.pdf" target="_blank" rel="noreferrer">Anexo 11: parámetros de evaluación social</a>. Los valores por zona, motivo y modo de transporte, leídos en diciembre de 2026.
