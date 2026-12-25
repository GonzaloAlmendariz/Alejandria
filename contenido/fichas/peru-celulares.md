---
en: what works, mobile phone coverage
simbolos: ["u", "a", "b"]
alias: [señal de celular, cobertura móvil, telefonía rural, torres de celular, mobile phones, beneficio a quien no usa]
preguntas: ["¿La señal de celular redujo la pobreza rural?", "¿Cómo se cuenta a quien se beneficia sin usar el servicio?"]
respuesta: "Con señal de celular, el consumo de los hogares rurales del Perú subió cerca de 11 %. También mejoraron hogares que no tenían celular."
formula: |
  $$\text{cambio}=\n{1}{u\cdot a}+\n{2}{(1-u)\cdot b}$$
  1 arriba | aporte de quienes lo usan
  2 abajo | aporte de quienes no lo usan
  lee | el cambio del pueblo es la parte que usa el servicio por lo que mejora, más la parte que no lo usa por lo que mejora.
figura: peru-celulares
confunde:
  - [peru-electricidad, "**\"Divido entre los que usan y tengo su efecto.\"** Es falso aquí. Quien no tiene celular también se entera de un precio o recibe una llamada prestada. En la otra ficha se supone que los demás no cambian."]
  - [derrames, "Es la idea general: lo que llega a quien no recibió el programa."]
---
## La idea
La señal llega al pueblo entero, y el teléfono, solo a algunos. Aun así, **quien no tiene teléfono puede ganar:** el vecino avisa el precio de la papa o presta el celular en una emergencia.

Un estudio juntó la fecha y la ubicación de cada torre con seis años de encuestas de hogares, de 2004 a 2009. Son 45 401 observaciones de zonas rurales del Perú. Comparó cada pueblo consigo mismo, antes y después de tener señal:

- El consumo de los hogares subió cerca de **11 %**.
- La pobreza bajó 8 puntos y la pobreza extrema, 5.
- Entre los hogares **sin celular**, la pobreza extrema también bajó unos 5 puntos.
- El gasto en celular se triplicó con creces. La gente pagó por él.

Las torres las ubicaron empresas, no un sorteo. Los autores revisaron si los pueblos ya venían mejorando antes de la señal y casi no hallaron señales de eso.

En la cuenta, $u$ es la parte que usa el servicio, $a$ lo que mejora esa parte y $b$ lo que mejora el resto.

## Un ejemplo resuelto
En un pueblo, el 40 % de los hogares tiene celular. Su consumo sube 20 % y el de los demás, 5 %. Son cifras inventadas, y los hogares gastaban parecido al inicio.
:::anota
$$\n{1}{0.40\cdot20}+\n{2}{0.60\cdot5}=\n{3}{11}$$
1 arriba | 8, de quienes tienen
2 abajo | 3, de los demás
3 arriba | por ciento, en todo el pueblo
:::
El pueblo mejora 11 %. Si se compara a los que tienen celular con los que no, dentro del pueblo, sale 15. **Esa resta pierde lo que ganaron los demás.**

La comparación correcta es con otro pueblo sin señal.

## Problemas
### Cambio del pueblo
El 30 % de los hogares usa un servicio y mejora 12 puntos. Los demás mejoran 2. ¿Cuántos puntos mejora el pueblo?
:::respuesta 5
Correcto.
:::
:::si 3.6
Solo contaste a quienes lo usan.
:::
:::si 7
Promediaste sin mirar cuántos hay de cada uno.
:::
:::pista
0.30 por 12, más 0.70 por 2.
:::
:::solución
$3.6+1.4=5$.
:::
### Efecto en quienes no lo usan
Un pueblo mejoró 9 puntos. La mitad usa el servicio y mejoró 14. ¿Cuántos puntos mejoró la otra mitad?
:::respuesta 4
Correcto.
:::
:::si 18
Dividiste todo el cambio entre la mitad. Una parte vino de quienes lo usan.
:::
:::si 2
Es lo que esa mitad aporta al promedio, no lo que mejoró.
:::
:::pista
La mitad de 14 es 7. Faltan 2, que vienen de la mitad del pueblo.
:::
:::solución
$(9-0.5\cdot14)/0.5=4$.
:::
### Con quién comparar
Vas a evaluar internet gratuito en la plaza de 20 pueblos. ¿Con quién comparas?
:::opciones
- Con pueblos parecidos sin internet :: Correcto. Incluye lo que ganan quienes no lo usan.
- Con los vecinos que no usan internet en esos pueblos :: Ellos también pueden haber ganado, y además son distintos.
- Con los mismos vecinos antes de instalarlo :: Mezclas el internet con todo lo demás que cambió ese año.
:::
:::pista
¿A quién le llega el beneficio dentro del pueblo?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Si nadie más se beneficia,** $b$ es cero y basta con mirar a quienes usan.
- **Los datos son de 2004 a 2009.** Era la primera señal en esos pueblos. Pasar de una señal buena a otra mejor no tiene por qué dar lo mismo.
- **No se sabe por qué camino mejoró:** precios, trabajo o contactos.

## Para el informe
:::anota
"En pueblos rurales, {1:la llegada de la señal subió el consumo cerca de 11 %}. {2:El beneficio también llegó a hogares sin celular}, así que {3:comparamos pueblos, no vecinos}."
1 arriba | el efecto del pueblo entero
2 abajo | por eso no se divide
3 abajo | con quién se compara
:::

## Dónde leerlo
- Beuermann, McKelvey y Vakis, <a href="https://scispace.com/pdf/mobile-phones-and-economic-development-in-rural-peru-4m6a230sia.pdf" target="_blank" rel="noreferrer">Mobile Phones and Economic Development in Rural Peru</a>, en inglés.
