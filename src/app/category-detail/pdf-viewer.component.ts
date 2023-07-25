import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'pdf-viewer-app',
  template: `<div style="height: 100%;">
    <pdf-viewer
      [src]="pdfPath"
      [render-text]="true"
      [original-size]="true"
      [zoom-scale]="'page-fit'"
      style="width: 100vw; height: 100vh"
    ></pdf-viewer>
  </div>`,
})
export class PdfViewerComponent implements OnInit {
  @Input() pdfPath = '';

  ngOnInit() {}
}
