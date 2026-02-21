import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { MahasiswaService } from '../services/mahasiswa.service';
import { addIcons } from 'ionicons';
import { pencilOutline, trashOutline, addOutline, searchOutline, schoolOutline, idCardOutline } from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, IonicModule]
})
export class HomePage implements OnInit {
  listMahasiswa: any[] = [];
  allMahasiswa: any[] = [];

  constructor(private mhsService: MahasiswaService) {
    addIcons({ pencilOutline, trashOutline, addOutline, searchOutline, schoolOutline, idCardOutline });
  }

  ngOnInit() { this.muatData(); }
  ionViewWillEnter() { this.muatData(); }

  muatData() {
    this.allMahasiswa = this.mhsService.getAllMahasiswa();
    this.listMahasiswa = [...this.allMahasiswa];
  }

  handleSearch(event: any) {
    const query = event.target.value.toLowerCase();
    this.listMahasiswa = this.allMahasiswa.filter(m => m.nama.toLowerCase().includes(query));
  }

  hapus(id: number) {
    this.mhsService.deleteMahasiswa(id);
    this.muatData();
  }
}
