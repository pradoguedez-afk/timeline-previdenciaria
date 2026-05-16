import re

# Agregamos \s* para permitir espacios accidentales que genera el OCR/PyMuPDF
CPF_PATTERN = r'\d{3}\.?\s*\d{3}\.?\s*\d{3}-?\s*\d{2}'

NIT_PATTERN = r'\d{3}\.\d{5}\.\d{2}-\d'

# El CNPJ es vital para identificar empresas en el CNIS
CNPJ_PATTERN = r'\d{2}\.\d{3}\.\d{3}/\d{4}-\d{2}'

# Las fechas son lo más importante para la Timeline
# Esta versión acepta tanto 01/01/2023 como 1/1/2023
DATE_PATTERN = r'\d{1,2}/\d{1,2}/\d{4}'

# Los indicadores suelen venir pegados o con guiones
INDICADORES_PATTERN = r'(IREC-LC123|PREM-EXT|AEXT-VI|PEXT|PRPPS|IEAN|PEMI)'