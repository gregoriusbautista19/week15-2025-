// app/mahasiswa/page.tsx
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default async function MahasiswaPage() {
  // Mengambil semua data mahasiswa dari database
  const mahasiswa = await prisma.mahasiswa.findMany();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Daftar Mahasiswa</h1>
      <ul>
        {mahasiswa.map((mhs) => (
          <li key={mhs.id}>
            {mhs.nama} - {mhs.jurusan}
          </li>
        ))}
      </ul>
    </div>
  );
}