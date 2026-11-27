import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

const INITIAL_USERS = [
  {
    name: "Maycon Santos",
    email: "maycon@aluno.senai.br",
    password: "123456",
  },
];

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(INITIAL_USERS);
  const [currentUser, setCurrentUser] = useState(INITIAL_USERS[0]);

  function registerUser({ name, email, password }) {
    const normalizedEmail = email.trim().toLowerCase();
    const exists = users.some((u) => u.email.toLowerCase() === normalizedEmail);
    if (exists) {
      return { ok: false, error: "Este e-mail já está cadastrado." };
    }
    const nextUser = {
      name: name.trim(),
      email: normalizedEmail,
      password,
    };
    setUsers((prev) => [...prev, nextUser]);
    setCurrentUser(nextUser);
    return { ok: true, user: nextUser };
  }

  function loginUser({ email, password }) {
    const normalizedEmail = email.trim().toLowerCase();
    const found = users.find(
      (u) => u.email.toLowerCase() === normalizedEmail && u.password === password
    );
    if (!found) {
      return { ok: false, error: "E-mail ou senha inválidos." };
    }
    setCurrentUser(found);
    return { ok: true, user: found };
  }

  function loginDemo() {
    setCurrentUser(INITIAL_USERS[0]);
  }

  function logout() {
    setCurrentUser(null);
  }

  return (
    <AuthContext.Provider
      value={{ currentUser, registerUser, loginUser, loginDemo, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
