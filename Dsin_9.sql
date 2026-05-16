9) Considerando a tabela de cadastro de clientes (CDCLIENTE) abaixo:
Escreva uma consulta SQL que retorne os mesmos dados da figura abaixo

SELECT CDCLICODIGO, CDCLINOME, CDCLIENDERECO, CDCLIUF, CDCLIATIVO
FROM CDCLIENTE
WHERE CDCLIUF = "ES"
AND CDCLIATIVO = "F"