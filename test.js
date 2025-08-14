import http from 'k6/http';
import { check, sleep } from 'k6';

export default function() {
    // 1️⃣ Positive GET: User ID 2
    let res = http.get('https://reqres.in/api/users/2');
    console.log("GET User 2:", res.status, res.body);
    check(res, {
        'GET User - Status 200': (r) => r.status === 200, // Cek status OK
        'GET User - Ada key data': (r) => JSON.parse(r.body).data !== undefined, // Pastikan key data ada
        'GET User - first_name Janet': (r) => JSON.parse(r.body).data.first_name === "Janet", // Cek nilai first_name
    });

    // 2️⃣ Negative GET: User ID tidak ada (23) → Reqres balikin 404
    let resNotFound = http.get('https://reqres.in/api/users/23');
    console.log("GET User 23:", resNotFound.status, resNotFound.body);
    check(resNotFound, {
        'GET User Not Found - Status 404': (r) => r.status === 404, // Cek memang 404
        'GET User Not Found - Body kosong': (r) => r.body === "{}", // Pastikan body kosong
    });

    // 3️⃣ Positive POST: Login sukses
    let loginRes = http.post('https://reqres.in/api/login', JSON.stringify({
        email: "eve.holt@reqres.in",
        password: "cityslicka"
    }), { headers: { 'Content-Type': 'application/json' } });
    console.log("Login success:", loginRes.status, loginRes.body);
    check(loginRes, {
        'Login sukses - Status 200': (r) => r.status === 200, // Status 200 OK
        'Login sukses - Token ada': (r) => JSON.parse(r.body).token !== undefined, // Token harus ada
    });

    // 4️⃣ Negative POST: Login gagal (missing password)
    let loginFailRes = http.post('https://reqres.in/api/login', JSON.stringify({
        email: "peter@klaven"
    }), { headers: { 'Content-Type': 'application/json' } });
    console.log("Login gagal:", loginFailRes.status, loginFailRes.body);
    check(loginFailRes, {
        'Login gagal - Status 400': (r) => r.status === 400, // Cek status 400
        'Login gagal - Pesan error benar': (r) => JSON.parse(r.body).error === "Missing password", // Pesan error harus sesuai
    });

    sleep(1); // Delay antar iterasi
}