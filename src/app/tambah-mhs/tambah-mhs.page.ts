import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, NavController } from '@ionic/angular';
import { MahasiswaService } from '../services/mahasiswa.service';
import { addIcons } from 'ionicons';
import { saveOutline } from 'ionicons/icons';

@Component({
  selector: 'app-tambah-mhs',
  templateUrl: './tambah-mhs.page.html',
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule]
})
export class TambahMhsPage {
  nama: string = ''; nim: string = ''; prodi: string = '';

  constructor(private mhsService: MahasiswaService, private navCtrl: NavController) {
    addIcons({ saveOutline });
  }

  simpan() {
    if (this.nama && this.nim && this.prodi) {
      this.mhsService.addMahasiswa({ id: Date.now(), nama: this.nama, nim: this.nim, prodi: this.prodi });
      this.navCtrl.back();
    }
  }
}
