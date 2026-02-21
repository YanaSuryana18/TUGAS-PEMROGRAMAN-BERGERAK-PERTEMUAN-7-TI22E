import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, NavController } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
import { MahasiswaService } from '../services/mahasiswa.service';
import { addIcons } from 'ionicons';
import { saveOutline } from 'ionicons/icons';

@Component({
  selector: 'app-edit-mhs',
  templateUrl: './edit-mhs.page.html',
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule]
})
export class EditMhsPage implements OnInit {
  id!: number;
  nama: string = '';
  nim: string = '';
  prodi: string = '';

  constructor(
    private route: ActivatedRoute,
    private mhsService: MahasiswaService,
    private navCtrl: NavController
  ) {
    addIcons({ saveOutline });
  }

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    const mhs = this.mhsService.getMahasiswaById(this.id);
    if (mhs) {
      this.nama = mhs.nama;
      this.nim = mhs.nim;
      this.prodi = mhs.prodi;
    }
  }

  simpan() {
    if (this.nama && this.nim && this.prodi) {
      this.mhsService.updateMahasiswa(this.id, {
        nama: this.nama,
        nim: this.nim,
        prodi: this.prodi
      });
      this.navCtrl.back();
    }
  }
}
