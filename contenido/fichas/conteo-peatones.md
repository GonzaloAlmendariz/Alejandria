---
en: pedestrian counts
simbolos: []
alias: [conteo de peatones, flujo peatonal, aforo peatonal, tránsito peatonal, gente que pasa por una tienda, conteo de bicicletas, footfall, pedestrian count]
preguntas: ["¿Cuánta gente pasa por este local?", "¿Puedo contar diez minutos por hora?"]
respuesta: "Se cuenta en ratos cortos repartidos por el día y se multiplica por la parte del tiempo que se observó. Contar una sola hora engaña mucho más."
formula: |
  $$\hat T=\n{1}{\frac{60}{m}}\sum_h\n{2}{c_h}$$
  1 abajo | cuántos ratos de m minutos tiene una hora
  2 arriba | personas contadas en la hora h
  lee | lo contado en cada hora, por los ratos que caben en una hora.
figura: conteo-peatones
confunde:
  - [conteo-asistentes, "**\"Pasaron 1200 personas, así que hay 1200 clientes posibles.\"** Es falso: el que va y vuelve cuenta dos veces. La otra ficha cuenta personas distintas en un evento. Aquí se cuentan pasos por un punto."]
---
## La idea
Antes de abrir un local se quiere saber cuánta gente pasa por la puerta. O una municipalidad quiere saber si la gente usa un puente peatonal.

**Una persona no puede contar doce horas seguidas** sin equivocarse. Y no hace falta. Se cuentan diez minutos de cada hora y se multiplica por seis. El mismo contador puede cubrir varias esquinas, yendo de una a otra.

**Qué cambia el resultado, de más a menos:**
1. **La hora.** A la 1 p. m. pasa mucha más gente que a las 10. Una sola hora no representa al día.
1. **El día.** Un sábado frente a un mercado es otro mundo.
1. **El azar de los diez minutos.** Es lo de menos si pasa bastante gente.

La guía de Estados Unidos dice que un conteo suelto de dos horas da errores altos al llevarlo a otros momentos. Recomienda 12 horas para conocer el perfil del día, y una semana entera si se puede.

**Los aparatos también fallan.** Los sensores infrarrojos cuentan de menos: dos personas juntas parecen una. En una prueba con varios lugares contaron 9 % menos que el video. Se comparan con un conteo a mano y se corrige.

## Un ejemplo resuelto
Son datos inventados. En cinco horas se contó diez minutos de cada una: 20, 35, 60, 45 y 30 personas.
:::anota
$$\n{1}{6}\cdot(20+35+60+45+30)=\n{2}{1140}$$
1 abajo | una hora tiene seis ratos de diez minutos
2 abajo | personas en las cinco horas
:::
**El error de los ratos.** Si la gente pasa sin ir en grupos, lo contado varía como su raíz: $6\sqrt{190}=83$. Es un 7 %. En la práctica varía más, porque la gente anda en pares y sale en oleadas con el semáforo.

**Con una sola hora, la de las 60,** habrías dicho $360\cdot5=1800$: 58 % de más.

## Problemas
### Diez minutos por hora
En cuatro horas se cuentan 15 minutos de cada una: 40, 70, 55 y 35 personas. ¿Cuántas pasaron en las cuatro horas?
:::respuesta 800
Correcto.
:::
:::si 1200
Multiplicaste por 6. En una hora hay cuatro ratos de 15 minutos.
:::
:::si 200
Falta multiplicar por la parte del tiempo que no se observó.
:::
:::pista
Se contó la cuarta parte del tiempo.
:::
:::solución
$$4\cdot(40+70+55+35)=800$$
:::
### Sensor que cuenta de menos
Un sensor marcó 440 personas. En la misma hora, un video mostró 500. Otro día marcó 880. ¿Cuántas pasaron ese otro día?
:::respuesta 1000
Correcto.
:::
:::si 940
Sumaste las 60 que faltaron. Falta en proporción a lo que pasa.
:::
:::si 774
Dividiste al revés: el sensor marca de menos.
:::
:::pista
$500/440=1.136$.
:::
:::solución
$$880\cdot\frac{500}{440}=1000$$
:::
### Dos locales
Para elegir entre dos locales se contó el local A un sábado y el B un martes. En A pasó el doble de gente. ¿Qué se hace?
:::opciones
- Contar los dos los mismos días y a las mismas horas :: Correcto. La diferencia puede ser del sábado y no de la calle.
- Elegir A :: Puede que un martes pase menos gente que en B.
- Dividir A entre dos, por ser sábado :: No se sabe cuánto sube el sábado en esa calle.
:::
:::pista
¿Qué cambió además del local?
:::
:::solución
La primera. Y además se mira quién pasa: mil escolares no son mil compradores de muebles.
:::

## Cuándo no vale
- **Para decir cuántas personas distintas pasaron.** Se cuentan pasos. Para personas hay que preguntar cuántas veces pasan.
- **Pasa poca gente.** Con 3 personas en diez minutos, el error es enorme. Se cuenta más tiempo.
- **Hay oleadas.** Cerca de un colegio o un paradero, los diez minutos tienen que ir cambiando de lugar dentro de la hora.
- **Multiplicar una semana por 52.** El verano, las clases y la Navidad cambian todo.

## En R
```r
x <- c(20, 35, 60, 45, 30)
c(total = 6 * sum(x), error = round(6 * sqrt(sum(x))), una_hora = 6 * 60 * 5)     # 1140 83 1800
c(4 * sum(40, 70, 55, 35), 880 * 500 / 440)                                      # 800 1000
```

## Para el informe
:::anota
"Pasaron {1:unas 1100 personas entre las 9 a. m. y las 2 p. m.}, {2:según conteos de diez minutos en cada hora}. {3:Una misma persona puede haberse contado más de una vez}."
1 arriba | redondeado, con su horario
2 abajo | cuánto se observó
3 abajo | cuenta pasos
:::

## Dónde leerlo
- <a href="https://www.fhwa.dot.gov/Policyinformation/travel_monitoring/pubs/hpl16026" target="_blank" rel="noreferrer">FHWA, conteo de peatones y bicicletas</a>, abierto. Cuánto tiempo contar y cómo se lleva al año. Se leyó en parte.
- <a href="https://www.nap.edu/read/22223/chapter/5" target="_blank" rel="noreferrer">National Academies, guía de conteos</a>, abierta. El error de cada tipo de aparato.
