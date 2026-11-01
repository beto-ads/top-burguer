// Endereço do backend. Usa o mesmo host de onde a página foi aberta, então funciona
// em localhost, no IP da rede (celular) e depois na hospedagem. Se a porta ou o
// endereço mudarem um dia, é só aqui.
// Desenvolvimento (Live Server, porta 5500): fala direto com o Spring na 8080.
// Producao (Nginx): mesmo dominio, prefixo /api.
const EM_DESENVOLVIMENTO = window.location.port === '5500';
const API_URL = EM_DESENVOLVIMENTO
    ? `http://${window.location.hostname || 'localhost'}:8080`
    : '/api';   