// Endereço do backend. Usa o mesmo host de onde a página foi aberta, então funciona
// em localhost, no IP da rede (celular) e depois na hospedagem. Se a porta ou o
// endereço mudarem um dia, é só aqui.
const API_URL = `https://${window.location.hostname || 'localhost'}:8080`;