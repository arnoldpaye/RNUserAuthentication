import axios from "axios";

const API_KEY = "AIzaSyClfeHHPdQPdmZtxk3oRjbvvmHgHTpxnXw";

export async function createUser(email, password) {
  await axios.post(
    `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${API_KEY}`,
    {
      email,
      password,
      returnSecureToken: true,
    },
  );
}
