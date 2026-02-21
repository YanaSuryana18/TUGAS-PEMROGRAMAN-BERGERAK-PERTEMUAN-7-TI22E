import { TestBed } from '@angular/core/testing';

// Ganti Mahasiswa menjadi MahasiswaService
import { MahasiswaService } from './mahasiswa.service';

describe('MahasiswaService', () => {
  let service: MahasiswaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MahasiswaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
