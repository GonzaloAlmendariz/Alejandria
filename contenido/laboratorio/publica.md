---
orden: 5
titulo: Publica o calla
capitulo: 4
fichas: [poder]
linea: "Mil equipos estudian el mismo programa. Solo publican los que hallaron algo. ¿Qué dirán?"
apuesta:
  p: "El efecto real es de 5 puntos. Entre los equipos que publican, ¿qué efecto dirán en promedio?"
  unidad: puntos
  min: -100
  rangos: []
---
Un programa sube la nota 5 puntos. Las notas tienen una desviación de 20. Tu equipo hace un estudio con dos grupos iguales, y lo mismo hacen otros mil equipos.

Hay una costumbre: se publica solo si la diferencia es estadísticamente significativa. Elige cuánta gente entra en cada estudio y piensa qué efecto leerás en las revistas.

## Después
Con poca gente, la diferencia tiene que salir muy grande para que se note. Los equipos con un resultado normal se callan. Los que publican son los que tuvieron suerte, y su número sale inflado.

Con 200 personas lo detecta menos de la mitad, y los que publican dicen 7.6 en vez de 5. Con 500 lo detectan 8 de cada 10, y la exageración casi desaparece. Es la otra cara del [[poder|poder]]: una muestra chica no solo pierde efectos, también exagera los que encuentra.

## Se nota que lo aprendiste cuando
Un estudio chico anuncia un efecto enorme y lo primero que preguntas es cuánta gente tenía.

## Gemelo
### Cuántos por grupo
La desviación es 10 y te importa detectar una diferencia de 2 puntos, con 80 % de poder y 5 % de significancia. ¿Cuántas personas por grupo? Usa 1.96 y 0.84.
:::respuesta 392 4
Sí, cerca de 392 por grupo.
:::
:::si 196
Falta el 2: son dos grupos, y cada uno aporta su error.
:::
:::si 784
Ese es el total de los dos grupos.
:::
:::pista
$n=2(1.96+0.84)^2S^2/d^2$.
:::
:::solución
$2\times2.8^2\times100/4=392$.
:::
