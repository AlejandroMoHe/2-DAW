const logsJSON = `[
  {"ip": "192.168.1.15", "endpoint": "/api/usuarios", "estado": 200},
  {"ip": "10.0.0.5", "endpoint": "/login", "estado": 404},
  {"ip": "999.12.1.1.5", "endpoint": "/dashboard", "estado": 200},
  {"ip": "172.16.0.8", "endpoint": "sin-barra/perfil", "estado": 999}
]`;

class AuditorLogs {
  procesar(jsonTexto) {
    const registros = JSON.parse(jsonTexto);

    const patronIP = /^\d{1,3}(\.\d{1,3}){3}$/;
    const patronEndpoint = /^\/[a-zA-Z0-9_/-]*$/;
    const patronEstado = /^[245]\d{2}$/;

    const validos = registros.filter(
      (r) =>
        patronIP.test(r.ip) &&
        patronEndpoint.test(r.endpoint) &&
        patronEstado.test(String(r.estado))
    );

    console.log(validos);
    return validos;
  }
}

const auditor = new AuditorLogs();
auditor.procesar(logsJSON);