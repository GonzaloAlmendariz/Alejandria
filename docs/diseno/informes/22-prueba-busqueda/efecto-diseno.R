set.seed(2026)
A<-3000; M<-40; rho<-.10; a<-(1/rho-1)/2
pa<-rbeta(A,a,a); Y<-matrix(rbinom(A*M,1,rep(pa,M)),A,M)
P<-mean(Y); sim<-function(k,m,R=6000) sd(replicate(R,{i<-sample(A,k); mean(vapply(i,function(j) mean(Y[j,sample(M,m)]),0))}))
form<-function(k,m,p=.5,r=rho){n<-k*m;d<-1+(m-1)*r;c(n=n,deff=d,nef=n/d,ee=sqrt(p*(1-p)/n*d),margen=100*1.96*sqrt(p*(1-p)/n*d))}
print(P); for(z in list(c(20,30),c(60,10),c(120,5))){print(round(form(z[1],z[2]),4)); cat('simulado EE',round(sim(z[1],z[2]),4),'\n')}
s<-sd(replicate(6000,mean(sample(Y,600)))); cat('MAS 600: sim',s,'formula',sqrt(.25/600),'margen',196*sqrt(.25/600),'\n')
# código de la ficha
m<-30; rho<-0.10; n<-600; deff<-1+(m-1)*rho; print(c(deff=deff,efectivas=n/deff,margen=1.96*sqrt(0.25/n*deff)))
print(385*form(1,10)['deff']); print(1.96^2*.25/.05^2)
library(survey)
i<-sample(A,20); base<-do.call(rbind,lapply(i,function(j) data.frame(aula=j,aprueba=Y[j,sample(M,30)],peso=A*M/600)))
dis<-svydesign(ids=~aula,weights=~peso,data=base); print(svymean(~aprueba,dis,deff=TRUE)); print(svymean(~aprueba,dis,deff="replace"))
D<-replicate(300,{i<-sample(A,20); b<-do.call(rbind,lapply(i,function(j) data.frame(aula=j,aprueba=Y[j,sample(M,30)],peso=A*M/600)));deff(svymean(~aprueba,svydesign(ids=~aula,weights=~peso,data=b),deff="replace"))}); print(c(mean(D),quantile(D,c(.05,.5,.95))))
