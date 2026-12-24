---
orden: 5
titulo: Publicación selectiva
capitulo: 4
fichas: [poder]
linea: "Mil equipos estudian el mismo programa y solo publican los que obtienen un resultado significativo."
apuesta:
  p: "El efecto real es de 5 puntos. ¿Qué efecto publicarán en promedio los equipos que publican?"
  unidad: puntos
  min: -100
  rangos:
    - [5, 5, "Coincide con el efecto real. Solo se publican los estudios que salieron muy por encima."]
segunda:
  - [[0], "Ahora cada estudio tiene 50 personas entre los dos grupos."]
  - [[2], "Ahora cada estudio tiene 200 personas entre los dos grupos."]
---
Un programa sube la nota 5 puntos. Las notas tienen una desviación de 20. Mil equipos hacen el mismo estudio, cada uno con dos grupos iguales.

Solo se publica si la diferencia es estadísticamente significativa. Elige cuántas personas tiene cada estudio y calcula qué efecto aparecerá en las revistas.

## Después
Con pocas personas, la diferencia solo es significativa si resulta muy grande. Los equipos con un resultado cercano al efecto real no publican. Los que publican obtuvieron por azar una diferencia mayor que la real.

Con 200 personas lo detecta menos de la mitad, y los que publican informan 7.6 en vez de 5. Con 500 lo detectan 8 de cada 10, y la exageración casi desaparece. Es otra consecuencia de un [[poder|poder]] bajo: una muestra chica pasa por alto efectos y exagera los que encuentra.

## Señal de aprendizaje
Cuando un estudio anuncia un efecto muy grande, revisas primero cuántas personas tenía.

## Gemelo
### Personas por grupo
La desviación es 10 y te importa detectar una diferencia de 2 puntos, con 80 % de poder y 5 % de significancia. ¿Cuántas personas por grupo? Usa 1.96 y 0.84.
:::respuesta 392 4
Sí, cerca de 392 por grupo.
:::
:::si 196
Falta el 2: son dos grupos, y cada uno aporta su error.
:::
:::si 400
Esa es la regla rápida, 16 por la varianza entre el cuadrado de la diferencia. Con 1.96 y 0.84 sale un número algo menor.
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
