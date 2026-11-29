function loginUsuario(email, password) {
  if (!email || !password || typeof email !== 'string' || typeof password !== 'string') {
    return { ok: false, message: 'Credenciales invalidas' };
  }
  if (password.length < 8) {
    return { ok: false, message: 'Credenciales invalidas' };
  }
  if (!email.includes('@')) {
    return { ok: false, message: 'Credenciales invalidas' };
  }
  return {
    ok: true,
    token: 'jwt-temporal-simulado',
    usuario: email.trim().toLowerCase()
  };
}

module.exports = { loginUsuario };