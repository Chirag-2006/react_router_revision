export async function getUserInfo() {
//   const res = await fetch("https://randomuser.me/api/");
//   const result = await res.json();
//   return result;

const res = await fetch("https://api.github.com/users/Chirag-2006")

return res.json()
}
