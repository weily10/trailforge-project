export interface User {
  password: string;
  username: string;
  // Add any other user properties you need
}

export interface RegistrationData {
  username: string;
  email: string;
  role: string;
  password: string;
  confirmPassword: string;
}

export interface UserData {
  id: string;
  username: string;
  email: string;
  role: string;
  password: string;
}
