---
en: trimmed mean
simbolos: []
alias: [media truncada, trimmed mean, media podada, promedio olímpico, promedio sin extremos]
preguntas: ["¿Puedo quitar los valores más altos y más bajos antes de promediar?", "¿Cuánto se recorta?"]
respuesta: "Es el promedio después de quitar la misma cantidad de datos arriba y abajo. Lo usual es 20 % por lado, decidido antes de mirar."
confunde:
  - [centro, "La mediana es el recorte llevado al máximo: deja solo el dato del medio."]
  - [atipicos, "Borrar los valores raros que uno encuentra no es recortar. Aquí la regla quita siempre los mismos lugares, sean raros o no."]
---
## La idea
En algunas competencias se quita la nota más alta y la más baja, y se promedia el resto. **Un jurado exagerado deja de importar** y el resto de notas sigue contando.

Con $n$ datos y un recorte de $\alpha$ por lado, se quitan $k=\alpha n$ de cada extremo, redondeado hacia abajo:
:::anota
$$\bar y_\alpha=\frac{\n{1}{y_{(k+1)}+\dots+y_{(n-k)}}}{\n{2}{n-2k}}$$
1 arriba | los del centro, ya ordenados
2 abajo | cuántos quedan
:::

**El recorte se fija antes de ver los datos.** Probar 5 %, 10 % y 20 %, y quedarse con el que más gusta, es elegir el resultado.

**Se estima otra cosa.** Si los datos tienen una cola larga hacia arriba, la media recortada queda por debajo de la media. No es un error, pero hay que decir cuál se usó.

## Un ejemplo resuelto
Ocho personas esperaron 3, 4, 5, 6, 8, 9, 30 y 50 minutos. Son datos inventados. Con 25 % por lado se quitan dos y dos:
:::anota
$$\frac{\n{1}{5+6+8+9}}{\n{2}{4}}=7$$
1 arriba | del tercero al sexto
2 abajo | los que quedan
:::

| Medida | Minutos |
|:--|--:|
| Media | 14.4 |
| Recortada, 25 % por lado | 7 |
| Mediana | 7 |

Seis de las ocho personas esperaron menos que la media. La recortada describe mejor una espera común. Para calcular cuántas horas de atención faltan, en cambio, hace falta la media.

## Problemas
### Recorte de diez notas
Diez notas ordenadas: 8, 11, 12, 13, 13, 14, 15, 15, 16 y 20. ¿Cuál es la media recortada al 20 % por lado?
:::respuesta 13.67 0.01
Correcto.
:::
:::si 13.7
Es la media de las diez. Falta quitar dos por lado.
:::
:::si 13.63
Quitaste una por lado. El 20 % de 10 son dos.
:::
:::pista
Promedia de 12 a 15: son seis notas.
:::
:::solución
$(12+13+13+14+15+15)/6=82/6=13.67$.
:::
### Datos que quedan
En una base de 45 personas se recorta 10 % por lado. ¿Cuántas quedan?
:::respuesta 37 0.001 personas
Correcto. El 10 % de 45 es 4.5 y se redondea hacia abajo.
:::
:::si 36
Restaste 20 % de una vez. Se quitan personas enteras: cuatro por lado.
:::
:::pista
Cuatro arriba y cuatro abajo.
:::
:::solución
$45-8=37$.
:::
### Recorte de un solo lado
Un analista quita el 5 % de ingresos más altos "para que no distorsionen" y promedia el resto. ¿Qué problema hay?
:::opciones
- Siempre baja el promedio, aunque los datos estén bien :: Correcto. Recortar un solo lado empuja el resultado en una dirección.
- Ninguno, es una media recortada :: La media recortada quita la misma cantidad de los dos lados.
- Que 5 % es muy poco :: Con más recorte bajaría todavía más.
:::
:::pista
¿Qué pasaría con una base perfecta?
:::
:::solución
Si se sospecha de esos ingresos, se verifican. Si no se puede, se informa con y sin ellos.
:::

## Cuándo no vale
- **Interesa el total.** Un presupuesto o una meta de ventas necesita todos los valores.
- **Más datos malos que el recorte.** Con 20 % por lado resiste hasta 20 %: [[quiebre-estimador]].
- **El margen se calcula como en la media.** Los datos que quedan ya no son una muestra al azar. La cuenta correcta está en [[comparar-recortadas]].

## En R
```r
espera <- c(3, 4, 5, 6, 8, 9, 30, 50)
mean(espera)                 # 14.4
mean(espera, trim = 0.25)    # 7: trim es lo que se quita de cada lado
mean(c(8, 11, 12, 13, 13, 14, 15, 15, 16, 20), trim = 0.2)   # 13.67
```

## Para el informe
"La espera promedio fue de 7 minutos, después de quitar el 25 % de valores más altos y el 25 % de más bajos. El recorte se definió en el plan de análisis."

## Dónde leerlo
La <a href="https://mirror.las.iastate.edu/CRAN/web/packages/WRS2/vignettes/WRS2.Rnw" target="_blank" rel="noreferrer">guía del paquete WRS2 de R</a> explica la media recortada y por qué el 20 % se usa como punto de partida. En inglés.
