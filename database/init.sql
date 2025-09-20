-- Script inicial proporcionado para la prueba técnica
-- Proyecto: CrediTrack
-- Autor: Yanick

create database Creditos
go

use  Creditos
go


IF  EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[TipoCredito]') AND type in (N'U'))
	drop table TipoCredito
go
create table TipoCredito
(
	Codigo varchar(15),
	Nombre varchar(60)
)
go
insert into TipoCredito(Codigo,Nombre )values('001','Crédito Corporativo')
insert into TipoCredito(Codigo,Nombre )values('002','Crédito de Consumo')
insert into TipoCredito(Codigo,Nombre )values('003','Micro Crédito')
go

--	select*from TipoCredito

IF  EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[Operaciones]') AND type in (N'U'))
	drop table Operaciones
go
create table Operaciones 
(
	OperacionID int identity(1,1) primary key,
	Identificacion varchar(10),
	Nombre varchar(100),
	TipoCredito varchar(15),
	Monto money,
	FechaInicio date,
	PlazoMeses int,
	Aprobado bit,
	FechaRegistro datetime
)
go

--	select*from Operaciones

insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('1718564883','JOSE ','002',55660,'20140623',208,'1',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('1040735005','GONZALO ','002',855205.33,'20201031',360,'0',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('411520204','DONATILA ','002',72800,'20140425',263,'0',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('830480809','ADOLFO ','002',282240.75,'20180115',324,'0',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('699097111','IGNACIO ','002',23000,'20150511',227,'1',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('385703024','JACQUELINE ','002',21800,'20220610',259,'1',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('754716408','TIRSIO ','002',10678,'20150820',234,'1',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('607681290','VICTOR ','002',635000,'20190716',372,'1',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('463621030','JUAN ','002',12325,'20150126',232,'1',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('78150753','CARLOS ','002',2060,'20150821',173,'1',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('1838810114','SONIA ','002',55510,'20140731',216,'1',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('96280642','ROLANDO ','002',38335,'20141111',326,'1',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('1990461536','EMILZA ','002',35415,'20150725',264,'1',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('2082872185','DARIO ','002',30000,'20190930',220,'1',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('174820904','SIGFREDO ','002',11510,'20150427',233,'1',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('516609061','PEDRO ','002',13090,'20140514',173,'1',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('1234869985','ETELVINA ','002',9906,'20131129',218,'1',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('1250444995','LILIANA ','002',15252,'20160428',220,'1',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('1340492877','BERTA ','002',75000,'20140110',260,'1',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('1016980883','EDUARDO ','002',22645,'20150909',234,'1',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('100752298','PAULINO ','002',25700,'20140331',236,'1',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('217032355','ROGELIO ','002',267750,'20190928',372,'0',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('708760747','MANUEL ','002',41500,'20131218',224,'1',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('1938390631','MAYRA ','002',74490,'20131203',315,'1',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('66648730','NIDIA ','002',13116,'20150825',236,'1',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('366822790','ERIC ','002',9500,'20140614',185,'1',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('617135886','DENISE ','002',161000,'20180627',300,'1',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('1100167049','EDITTA ','002',25223,'20190831',245,'0',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('560805534','JUAN ','002',8000,'20240528',60,'0',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('441144578','RICARDO ','002',65320,'20150117',208,'0',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('396736149','JORGE ','002',17705,'20140529',208,'1',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('1655118274','SEGUNDO ','002',9550,'20160130',232,'1',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('778398945','ELIAS ','002',87278.99,'20231031',12,'1',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('995447592','JUAN ','002',24420,'20140731',234,'1',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('713287755','NELSON ','002',36600,'20131227',206,'1',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('1511529793','LUIS ','002',11250,'20150611',209,'1',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('378036002','DELFIN ','002',25578,'20150620',219,'1',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('198848266','JULIO ','002',18826,'20151001',209,'1',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('252857756','DIEGO ','002',7500,'20190820',108,'1',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('1880491284','LIDIA ','002',31700,'20140729',198,'0',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('308121175','VICTOR ','002',11335,'20140910',204,'0',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('1372835004','JUAN ','002',240000,'20150630',348,'0',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('62407121','JOSE ','002',8000,'20240517',60,'1',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('1783293776','RICARDO ','002',78000,'20210106',72,'1',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('1989275582','ANITA ','002',18000,'20150928',156,'1',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('116179964','FERNANDO ','002',10623,'20151020',222,'1',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('1611046936','CARLOS ','002',11680,'20140311',202,'1',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('1786540029','JHON ','002',115854.46,'20200706',299,'1',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('1898871414','LUZMILA ','002',21891,'20150223',217,'0',getdate())
insert into Operaciones(Identificacion, Nombre, TipoCredito, Monto, FechaInicio, PlazoMeses, Aprobado, FechaRegistro) values('56046973','APARICIO ','002',290000,'20170513',240,'1',getdate())


go