import {Component, OnInit} from '@angular/core';

@Component({
  selector: 'site-footer',
  standalone: false,
  templateUrl: './site-footer.component.html',
  styleUrls: ['./site-footer.component.scss']
})
export class SiteFooterComponent implements OnInit {
  currentYear: number;

  ngOnInit() {
    this.currentYear = new Date().getFullYear();
  }
}
