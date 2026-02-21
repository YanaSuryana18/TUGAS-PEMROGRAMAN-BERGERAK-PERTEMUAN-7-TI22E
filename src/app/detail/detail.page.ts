import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { MahasiswaService } from '../services/mahasiswa.service';
import { addIcons } from 'ionicons';
import { idCardOutline, schoolOutline, personOutline } from 'ionicons/icons';

@Component({
  selector: 'app-detail',
  templateUrl: './detail.page.html',
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class DetailPage implements OnInit {
  mhs: any;
  constructor(private route: ActivatedRoute, private mhsService: MahasiswaService) {
    addIcons({ idCardOutline, schoolOutline, personOutline });
  }

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.mhs = this.mhsService.getMahasiswaById(id);
  }
}
