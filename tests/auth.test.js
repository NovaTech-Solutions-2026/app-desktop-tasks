const { loginUsuario } = require('../auth');

describe('HU02 - Inicio de sesion seguro', () => {
  test('permite inicio de sesion con datos validos', () => {
    const res = loginUsuario('usuario@novatech.com', 'ClaveSegura123');
    expect(res.ok).toBe(true);
    expect(res.token).toBeDefined();
  });

  test('rechaza contrasena corta con mensaje neutro', () => {
    const res = loginUsuario('usuario@novatech.com', '12345');
    expect(res.ok).toBe(false);
    expect(res.message).toBe('Credenciales invalidas');
  });

  test('rechaza correo invalido o vacio', () => {
    const res = loginUsuario('', 'ClaveSegura123');
    expect(res.ok).toBe(false);
    expect(res.message).toBe('Credenciales invalidas');
  });
});