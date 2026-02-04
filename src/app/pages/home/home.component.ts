import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportComponent } from '../report/report.component';
import { FaceScanComponent } from '../face-scan/face-scan.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FaceScanComponent, ReportComponent],
  templateUrl: './home.component.html'
})
export class HomeComponent {
  result: any;

  onScanComplete(data: any) {
    this.result = data;
  }
}
