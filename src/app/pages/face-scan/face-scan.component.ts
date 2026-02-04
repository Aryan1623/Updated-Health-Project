import {
  Component,
  ElementRef,
  ViewChild,
  EventEmitter,
  Output
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-face-scan',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './face-scan.component.html'
})
export class FaceScanComponent {
  @ViewChild('video', { static: true }) video!: ElementRef<HTMLVideoElement>;
  @ViewChild('canvas', { static: true }) canvas!: ElementRef<HTMLCanvasElement>;

  @Output() scanComplete = new EventEmitter<any>(); // 🔥 send result to parent

  loading = false;
  stream!: MediaStream;

  constructor(private api: ApiService) {}

  async startCamera() {
    this.stream = await navigator.mediaDevices.getUserMedia({ video: true });
    this.video.nativeElement.srcObject = this.stream;
  }

  stopCamera() {
    this.stream?.getTracks().forEach(track => track.stop());
  }

  captureAndAnalyze() {
    this.loading = true;

    const video = this.video.nativeElement;
    const canvas = this.canvas.nativeElement;
    const ctx = canvas.getContext('2d')!;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    ctx.drawImage(video, 0, 0);

    canvas.toBlob(blob => {
      if (!blob) {
        this.loading = false;
        return;
      }

      const formData = new FormData();
      formData.append('image', blob, 'face.jpg');

      // ✅ Correct service call
      this.api.analyze(formData).subscribe({
        next: res => {
          this.scanComplete.emit(res);   // 🔥 send result upward
          this.loading = false;
          this.stopCamera();
        },
        error: err => {
          console.error('Scan failed', err);
          this.loading = false;
          this.stopCamera();
        }
      });
    }, 'image/jpeg');
  }
}
