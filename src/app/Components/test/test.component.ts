import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { QRCodeModule } from 'angularx-qrcode';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { interval, map } from 'rxjs';
import { AadharFormatPipe } from './../../Pipes/aadhar-format.pipe';

@Component({
  selector: 'app-test',
  templateUrl: './test.component.html',
  styleUrl: './test.component.css',
  standalone: true,
  imports: [CommonModule, FormsModule, QRCodeModule, HttpClientModule, AadharFormatPipe]
})
export class TestComponent implements OnInit {

  serialNumbers: number[] = [];
  selectedSerialNumber: number | null = null;
  playerDetails: any = null;
  allPlayers: any = null;
  scannedPlayer: any;

  defaultPhotoUrl: string = 'https://wscdn-01.kapsarc.org/wp-content/uploads/2018/09/Male-silhouette-2.jpg';
  
  imageSrc: string | null = null;   // Used in <img>

  public qrCodeData: any = '';
  public qrCodeUrl: any = '';

  color: string = 'black';
  constructor(private http: HttpClient, private route: Router) { }

  ngOnInit(): void {
    this.serialNumbers = Array.from({ length: 559 }, (_, i) => i + 1);
    this.http.get<any[]>('assets/Data/Player.json').subscribe((data) => {
      this.allPlayers = data || [];
    });
  }

  onSubmit(): void {
    console.log('Selected Number', this.selectedSerialNumber);
    const serial = this.selectedSerialNumber?.toString().padStart(4, '0');
    console.log('Serial Number', serial);
    this.playerDetails = this.allPlayers.find((player: any) => player.SL_NO === serial);

    if (this.playerDetails?.PHOTO) {
      const fileId = this.extractFileId(this.playerDetails.PHOTO);
      if (fileId) {
        this.downloadFromProxy(fileId);
      }
    }

    console.log('photo URL', this.playerDetails.PHOTO)
    this.generateQRCode();
    console.log('Selected Player details', this.playerDetails);
  };

  /** Download Photo from Google Drive URL */
  downloadFromProxy(fileId: string) {
    const proxyUrl = `https://localhost:7180/api/GoogleDriveProxy/${fileId}`;
/*    const proxyUrl = `${environment.apiBaseUrl}/api/GoogleDriveProxy/${fileId}`;*/

    this.http.get(proxyUrl, { responseType: 'blob' }).subscribe({
      next: (blob) => {
        this.imageSrc = URL.createObjectURL(blob);
      },
      error: (err) => {
        console.error("Error fetching via .NET proxy", err);
        this.imageSrc = this.defaultPhotoUrl;
      }
    });
  }

  /** Extract file ID from Google Drive URL */
  private extractFileId(url: string): string | null {
    let m = url.match(/[?&]id=([^&]+)/);   // handles open?id=...
    if (m) return m[1];

    m = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);  // handles /file/d/FILE_ID/
    if (m) return m[1];

    return null;
  }

  onImageError(event: Event) {
    (event.target as HTMLImageElement).src = this.defaultPhotoUrl;
  }

  currentClass$ = interval(1000).pipe(
    map(i => i % 2 === 0 ? 'color1' : 'color2')
  );

  generatePdf() {
    const element = document.getElementById('pdf-template') as HTMLElement;

    html2canvas(element, {
      scale: 4, // Higher scale for better quality (default is 1)
      useCORS: true,
      allowTaint: true,
      logging: true
    }).then(canvas => {
      const imgData = canvas.toDataURL('image/png');

      // A4 dimensions in millimeters
      const pdf = new jsPDF('l', 'mm', 'a4');
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      // Calculate width and height to preserve image aspect ratio
      const canvasAspectRatio = canvas.width / canvas.height;
      let imgWidth = pageWidth;
      let imgHeight = imgWidth / canvasAspectRatio;

      if (imgHeight > pageHeight) {
        imgHeight = pageHeight;
        imgWidth = imgHeight * canvasAspectRatio;
      }

      const x = (pageWidth - imgWidth) / 2;
      const y = (pageHeight - imgHeight) / 2;

      pdf.addImage(imgData, 'PNG', x, y, imgWidth, imgHeight);
      console.log('Certificate imgWidth', imgWidth);
      console.log('Certificate imgHeight', imgHeight);
      pdf.save(`${this.playerDetails.SL_NO}-${this.playerDetails.NAME}.pdf`);
    });
  }

  generateQRCode() {
    const serial = this.selectedSerialNumber?.toString().padStart(4, '0');
    const data = JSON.stringify(this.playerDetails);
    this.qrCodeData = data;
    this.qrCodeUrl = `${window.location.origin}/player-details/${serial}`;
    console.log('QR Code data', this.qrCodeData);
    console.log('QR Code URL', this.qrCodeUrl);
  }

  disableContextMenu(event: MouseEvent) {
    event.preventDefault();
  }

}
