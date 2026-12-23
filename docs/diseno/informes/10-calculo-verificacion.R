# Comprueba cada numero de 10-calculo.md. Solo R base. Rscript 10-calculo-verificacion.R
ok <- function(que, a, b, tol = 1e-3) {
  bien <- all(abs(a - b) <= tol * pmax(1, abs(b)))
  cat(if (bien) "OK   " else "FALLA", que, ":", paste(signif(a, 6), collapse = " "), "\n")
  if (!bien) fallas <<- fallas + 1
}
fallas <- 0; set.seed(2026)

# ---- Ficha 7.4: el promedio como minimo ----
x <- c(2, 4, 6, 8); E <- function(c, y = x) sum((y - c)^2); dE <- function(c, y = x) -2 * sum(y - c)
ok("E(3), E(5), E(6), E(8)", sapply(c(3, 5, 6, 8), E), c(36, 20, 24, 56))
ok("pendientes en 3, 5, 6, 8", sapply(c(3, 5, 6, 8), dE), c(-16, 0, 8, 24))
ok("optimize encuentra 5", optimize(E, c(0, 14))$minimum, 5)
ok("identidad E(c)=E(prom)+n(c-prom)^2", E(7.3), 20 + 4 * 2.3^2)
y <- c(2, 4, 6, 12); ok("ultima casa a 12: minimo 6, E=56", c(optimize(E, c(0, 14), y = y)$minimum, E(6, y)), c(6, 56))
A <- function(c, y) sum(abs(y - c)); ok("suma de distancias plana entre 4 y 6", c(A(4, y), A(5, y), A(6, y), A(3.9, y) > A(4, y)), c(12, 12, 12, 1))
z <- c(3, 7, 8, 10); ok("ejercicio 3,7,8,10", c(mean(z), E(7, z), dE(5, z), E(5, z)), c(7, 26, -16, 42))
par <- combn(x, 2); dentro <- apply(par, 2, function(v) sum((v - mean(v))^2)); real <- apply(par, 2, function(v) sum((v - 5)^2))
ok("dentro <= respecto al real, siempre", all(dentro <= real), 1); ok("suma dentro, suma real", c(sum(dentro), sum(real)), c(40, 60))

# ---- Margen de error y p = 0.5 ----
f <- function(p) sqrt(p * (1 - p)); ok("maximo de sqrt(p(1-p))", optimize(f, c(0, 1), maximum = TRUE)$maximum, .5)
ok("margen n=600 con p=.5,.3,.1", 196 * f(c(.5, .3, .1)) / sqrt(600), c(4.00, 3.67, 2.40), 5e-3)

# ---- Ficha 12.2: dos zonas ----
W <- c(600, 300) / 900; S <- c(4, 16); cc <- c(10, 40); a <- (W * S)^2
V <- function(n) sum(a / n); cte <- sum(a / c(600, 300))
ok("a1, a2", a, c(7.1111, 28.4444)); ok("constante de poblacion finita", cte, .106667)
ee <- function(n) sqrt(V(n) - cte)
ok("n=90: varianza prop, iguales, optima", c(V(c(60, 30)), V(c(45, 45)), V(c(30, 60))), c(1.06667, .790123, .711111))
ok("n=90: error estandar", c(ee(c(60, 30)), ee(c(45, 45)), ee(c(30, 60))), c(.9798, .8267, .7775))
ok("optimo numerico n1", optimize(function(u) V(c(u, 90 - u)), c(1, 89))$minimum, 30)
ok("ahorro equivalente: n proporcional con la misma V sin cpf", 90 * V(c(60, 30)) / V(c(30, 60)), 135)
ok("presupuesto 3000: 60 y 60; 100 y 50; 33.3 y 66.7", c(V(c(60, 60)), V(c(100, 50)), V(c(100, 200) / 3)), c(.592593, .64, .64))
ok("EE con cpf", c(ee(c(60, 60)), ee(c(100, 50))), c(.6971, .7303))
ok("costos", c(sum(cc * c(60, 60)), sum(cc * c(100, 50)), sum(cc * c(100, 200) / 3)), c(3000, 3000, 3000))
K <- sum(W * S * sqrt(cc))^2; lam <- K / 3000^2
ok("K, V optima, lambda por sol", c(K, K / 3000, lam), c(1777.78, .592593, .000197531))
ok("100 soles mas: aproximado y exacto", c(100 * lam, K / 3000 - K / 3100), c(.0197531, .0191159))
ok("lambda igual en las dos zonas", a / (c(60, 60)^2 * cc), c(lam, lam))
ok("si S2 estimado en 12 y no 16 (n=90): n y V real", {n <- 90 * W * c(4, 12) / sum(W * c(4, 12)); c(n, V(n))}, c(36, 54, .724280))
Ns <- c(600, 300, 100); Ss <- c(5, 10, 30); n3 <- 200 * Ns * Ss / sum(Ns * Ss); ok("tope: 3 estratos n=200", n3, c(66.667, 66.667, 66.667))
n4 <- 400 * Ns * Ss / sum(Ns * Ss); ok("tope: con n=400 el tercero pide mas de 100", n4, rep(133.333, 3))

# ---- Ficha 7.3: la siguiente entrevista ----
n <- c(2, 10, 50, 400); ok("exacto 1/n-1/(n+1)", 1 / n - 1 / (n + 1), c(1/6, .00909091, .000392157, 6.23441e-06), 1e-6)
ok("derivada / exacto", (1 / n^2) / (1 / n - 1 / (n + 1)), c(1.5, 1.1, 1.02, 1.0025))
ok("en 60 y 30, que gana la siguiente", a / (c(60, 30) * c(61, 31)), c(.00194292, .0305854), 1e-5)

# ---- Raiz de n, regla practica de elasticidad ----
ok("1% mas de muestra baja EE cerca de 0.5%", 100 * (1 - 1 / sqrt(1.01)), .4963)
ok("10%, 100% mas", 100 * (1 - 1 / sqrt(c(1.1, 2))), c(4.654, 29.289))
ok("log: coef .08, .40 y su cambio porcentual", 100 * (exp(c(.08, .40)) - 1), c(8.329, 49.182))

# ---- Ficha 12.4: metodo delta ----
p <- .30; m <- 600; se <- sqrt(p * (1 - p) / m); g <- 1 / (p * (1 - p)); L <- qlogis(p) + c(-1, 1) * 1.96 * se * g
ok("EE de p, derivada, EE del logit", c(se, g, se * g), c(.0187083, 4.7619, .0890871)); ok("IC logit en proporcion", plogis(L), c(.26466, .33790)); ok("IC directo", p + c(-1, 1) * 1.96 * se, c(.26333, .33667))
sim <- rbinom(2e5, m, p) / m; ok("simulacion EE logit", sd(qlogis(sim)), se * g, .01)
mx <- 40; my <- 14; sx <- 20; sy <- 6; r <- .8; k <- 400; R <- my / mx
vR <- (sy^2 - 2 * R * r * sx * sy + R^2 * sx^2) / (k * mx^2)
ok("razon: R, EE delta, EE ingenuo", c(R, sqrt(vR), sy / sqrt(k) / mx), c(.35, .00527376, .0075))
bx <- rnorm(2e5, mx, sx / sqrt(k)); by <- my + r * sy / sx * (bx - mx) + rnorm(2e5, 0, sy * sqrt(1 - r^2) / sqrt(k))
ok("simulacion EE razon", sd(by / bx), sqrt(vR), .02)
sm <- rbinom(2e5, 100, .5) / 100; ok("donde falla: p(1-p) en .5, delta dice 0, simulado", sd(sm * (1 - sm)), .0035, .001)
# segundo orden
ok("recta y parabola para 1/sqrt(n) en n=100, a 121", c(.1 - .0005 * 21, .1 - .0005 * 21 + .5 * 7.5e-6 * 21^2, 1 / 11), c(.0895, .0911538, .0909091))

# ---- Capitulo 11 ----
ok("duracion uniforme 20 a 40: altura, area 25 a 30; en horas altura 3", c(1/20, 5/20, 1 / (2/3 - 1/3), 3 * 5/60), c(.05, .25, 3, .25))
ok("normal: altura en el centro con s=.1 y area 1 s", c(dnorm(0, 0, .1), pnorm(1) - pnorm(-1)), c(3.98942, .682689))
Lz <- function(p) p^2; ok("Lorenz p^2: Gini y 10% mas rico", c(1 - 2 * integrate(Lz, 0, 1)$value, 1 - Lz(.9)), c(1/3, .19))
LP <- function(p, al) 1 - (1 - p)^(1 - 1 / al); ok("Pareto alfa 1.5: Gini y 10% mas rico", c(1 - 2 * integrate(LP, 0, 1, al = 1.5)$value, 1 - LP(.9, 1.5)), c(.5, .464159))
ok("tiras: 4, 10, 100 tiras (altura izquierda) bajo p^2", sapply(c(4, 10, 100), function(k) sum((0:(k - 1) / k)^2) / k), c(.21875, .285, .32835))
# logistica
ok("pendiente logistica maxima b/4 con b=.8", .8 * .25, .2); ok("con p=.1", .8 * .09, .072)
# derivada parcial / interaccion
ok("minimos cuadrados con x=0,1,2,3 y=2,4,6,8", coef(lm(c(2, 4, 6, 8) ~ I(0:3))), c(2, 2)); 
u <- c(1, 2, 3, 4); v <- c(3, 4, 8, 9); ok("recta 1..4 con 3,4,8,9", c(coef(lm(v ~ u)), sum(resid(lm(v ~ u))), sum(u * resid(lm(v ~ u)))), c(.5, 2.2, 0, 0))

# ---- Ficha 7.8: cuantas encuestas por manzana ----
c1 <- 90; c2 <- 10; ro <- .10
costo <- function(m) (c1 + c2 * m) * (1 + (m - 1) * ro) / m        # soles por encuesta efectiva
ok("m optimo por formula y numerico", c(sqrt(c1 / c2 * (1 - ro) / ro), optimize(costo, c(1, 60))$minimum), c(9, 9))
ok("soles por encuesta efectiva con 1, 5, 9, 15, 20, 30", sapply(c(1, 5, 9, 15, 20, 30), costo), c(100, 39.2, 36, 38.4, 42.05, 50.7))
ok("forma corta 18 + 81/m + m", sapply(c(5, 9, 20), function(m) 18 + 81 / m + m), sapply(c(5, 9, 20), costo))
man <- function(m, B = 9000) { k <- B / (c1 + c2 * m); c(manzanas = k, encuestas = k * m, efectivas = k * m / (1 + (m - 1) * ro)) }
ok("9000 soles, m=9", man(9), c(50, 450, 250)); ok("9000 soles, m=20", man(20), c(31.0345, 620.690, 214.031))
ok("con 31 manzanas enteras de 20", c(31 * 290, 620, 620 / 2.9), c(8990, 620, 213.793))
ok("ro=.02 y ro=.25", sqrt(9 * (1 - c(.02, .25)) / c(.02, .25)), c(21, 5.19615))
ok("pendientes en m=5 y m=20", 1 - 81 / c(5, 20)^2, c(-2.24, .7975))
# ---- Prueba de entrada ----
ok("margen con 400 y 900, baja por cada 100", c(98 / 20, 98 / 30, (98 / 20 - 98 / 30) / 5), c(4.9, 3.26667, .326667))
# ---- La Ciudad: desviaciones por distrito sacadas de la maqueta ----
Sd <- c(5.119, 4.923, 5.157, 5.352); nn <- 100 * Sd / sum(Sd); eC <- function(n) sqrt(sum((1/16) * (1 - n / 225) * Sd^2 / n))
ok("La Ciudad: Neyman casi igual a proporcional", c(nn, eC(rep(25, 4)), eC(nn)), c(24.91, 23.95, 25.09, 26.04, .4846, .4844))
# ---- Redondeo de Wright (Census RRS2019-03): enumeracion ----
Nw <- c(61, 41, 47); Sw <- c(6, 4, 10); cw <- c(4, 1, 9); g3 <- as.matrix(expand.grid(1:13, 1:41, 1:6)); g3 <- g3[g3 %*% cw <= 55, ]
vw <- apply(g3, 1, function(n) sum((Nw * Sw)^2 * (1 / n - 1 / Nw))); ok("mejor reparto entero con 55 y su costo", c(g3[which.min(vw), ], sum(g3[which.min(vw), ] * cw)), c(4, 3, 4, 55))
# densidad triangular f(x)=2x en [0,1]
ok("f(x)=2x: area, P(X<.5), esperanza, varianza", c(1, .25, integrate(function(x) 2*x^2, 0, 1)$value, integrate(function(x) 2*x*(x-2/3)^2, 0, 1)$value), c(1, .25, 2/3, 1/18))

# ---- Ejercicios sueltos de las fichas ----
mm <- 1:40; ok("7.8: m que cuestan hasta 10 % mas", range(mm[costo(mm) <= 39.6]), c(5, 16)); ok("7.8: a mano", c(sqrt(4 * .8 / .2), 1 - 81 / 9), c(4, -8))
ok("7.8: 15 en vez de 9", costo(15) / 36, 1.0667); ok("12.2: con 6000 soles, n y lambda", c(K / 6000^2 * 1e5, 7.11111 / (120^2 * 10) * 1e5), c(4.93827, 4.93827))
ok("12.2: varianza extra con S2=12 en vez de 16", .724280 / .711111, 1.0185); ok("12.4: EE de log de un promedio 50 con EE 2", 2 / 50, .04)
ok("12.4: razon con correlacion 0", sqrt((36 + .1225 * 400) / (400 * 1600)), .01152443)
ok("prueba de entrada: raiz de .25; logaritmos", c(sqrt(.5 * .5), log(1500 / 1000) - log(3000 / 2000)), c(.5, 0))
cat("\nFallas:", fallas, "\n")
