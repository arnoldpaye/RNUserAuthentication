import axios from "axios";

const API_KEY = "AIzaSyClfeHHPdQPdmZtxk3oRjbvvmHgHTpxnXw";

async function authenticate(mode, email, password) {
  const url = `https://identitytoolkit.googleapis.com/v1/accounts:${mode}?key=${API_KEY}`;
  const response = await axios.post(url, {
    email,
    password,
    returnSecureToken: true,
  });
  
  console.log(JSON.stringify(response.data, null, 2));
}

export async function createUser(email, password) {
  await authenticate("signUp", email, password);
}

export async function login(email, password) {
  await authenticate("signInWithPassword", email, password);
}
