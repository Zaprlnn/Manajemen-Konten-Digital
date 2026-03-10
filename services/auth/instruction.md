# Cara Penggunaan Auth Service

## Import
```typescript
import { registerUser, loginUser, getUserProfile } from "../../../services/auth";
```

## Registrasi User Baru

```typescript
const data = {
  email: "user@email.com",
  password: "passwordku",
  nama: "Nama User",
  deskripsi: "Deskripsi user",
  website: "https://website.com",
  fotoProfile: file, // tipe File (browser) atau string (URL)
  socialMedia: "@username"
};

const userCredential = await registerUser(data);
console.log(userCredential.user.uid);
```
- Jika `fotoProfile` berupa File, maka akan diupload ke Supabase Storage dan URL-nya otomatis disimpan ke Firestore.
- Jika sudah punya URL foto, bisa langsung isi string URL pada `fotoProfile`.

## Login User

```typescript
const userCredential = await loginUser("user@email.com", "passwordku");
console.log(userCredential.user.uid);
```

## Ambil Data Profil User

```typescript
const profile = await getUserProfile("uid-user");
console.log(profile);
```

## Catatan
- Pastikan variabel environment di file `.env` sudah diisi dengan benar.
- Untuk penggunaan di Node.js, pastikan sudah import dan konfigurasi dotenv di entrypoint utama:
  ```typescript
  import "dotenv/config";
  ```
- Untuk upload file di Node.js, gunakan objek `File` dari browser atau library seperti `form-data`/`fs` jika backend.
