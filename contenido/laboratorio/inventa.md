---
orden: 2
titulo: Inventa una medida
capitulo: 1
fichas: [varianzas]
linea: "Cuatro pueblos con el mismo promedio. Uno te hará fallar más que los otros. ¿Cuál, y cómo lo sabrías sin probar?"
apuesta:
  p: "Solo puedes visitar dos casas. ¿En qué pueblo te vas a equivocar más, en lo típico?"
  o: ["Olmos: 2, 2, 8 y 8", "Alisos: 3, 4, 6 y 7", "Sauces: 2, 3, 7 y 8", "Cedros: 1, 5, 5 y 9"]
---
Son cuatro pueblos de cuatro casas. En todos se gasta 5 soles en promedio. Vas a visitar dos casas y dar el promedio de esas dos.

Arma una cuenta que ordene los pueblos del más confiable al más traicionero. Tienes que poder hacerla mirando los datos, sin sacar muestras. Prueba varias combinaciones y mira cómo queda la tabla.

## Después
La diferencia entre la casa mayor y la menor pone primero a Cedros, y se equivoca. La distancia promedio cree que Sauces es peor que Cedros, y también se equivoca. Solo elevar al cuadrado y promediar ordena bien los cuatro.

No es casualidad. El error de tu visita depende del pueblo únicamente a través de la [[varianzas|varianza]]. Por eso existe esa fórmula y no otra: es la que predice cuánto te vas a equivocar.

## Se nota que lo aprendiste cuando
Ves dos pueblos, eliges el que tiene menos distancia entre extremos y más varianza, y explicas por qué los extremos engañan.

## Gemelo
### Dos pueblos más
En uno gastan 4, 4, 10 y 10. En otro, 3, 7, 7 y 11. Los dos promedian 7. Visitas dos casas. ¿Cuál es el error estándar en el más traicionero?
:::respuesta 1.732 0.01
Sí: es el primero, aunque sus extremos estén más cerca. En el segundo el error es 1.63.
:::
:::si 1.633
Ese es el del segundo. Compara las dos varianzas.
:::
:::si 2.449
Falta la corrección: visitas a la mitad del pueblo.
:::
:::pista
La varianza del primero divide entre 3: $S^2=36/3$.
:::
:::solución
En el primero, $S^2=36/3=12$ y el error es $\sqrt{(1-2/4)\cdot12/2}=\sqrt3\approx1.73$. En el segundo, $S^2=32/3$ y el error es 1.63.
:::
