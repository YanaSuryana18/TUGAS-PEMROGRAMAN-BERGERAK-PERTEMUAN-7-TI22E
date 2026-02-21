import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class MahasiswaService {
  private dataMahasiswa = [
    { id: 1, nama: 'Budi Santoso', nim: '2021001', prodi: 'Teknik Informatika' },
    { id: 2, nama: 'Siti Aminah', nim: '2021002', prodi: 'Sistem Informasi' }
  ];

  getAllMahasiswa() { return this.dataMahasiswa; }

  getMahasiswaById(id: number) {
    return this.dataMahasiswa.find(m => m.id === id);
  }

  addMahasiswa(mhs: any) { this.dataMahasiswa.push(mhs); }

  updateMahasiswa(id: number, dataUpdate: any) {
    const index = this.dataMahasiswa.findIndex(m => m.id === id);
    if (index !== -1) {
      this.dataMahasiswa[index] = { ...this.dataMahasiswa[index], ...dataUpdate };
    }
  }

  deleteMahasiswa(id: number) {
    this.dataMahasiswa = this.dataMahasiswa.filter(m => m.id !== id);
  }
}
