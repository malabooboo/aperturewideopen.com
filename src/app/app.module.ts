import {NgModule} from '@angular/core';
import {BrowserModule} from '@angular/platform-browser';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {ScrollToDirective} from '../shared/scroll-to/scroll-to.directive';

import {SectionAboutComponent} from '../section-about/section-about.component';
import {SectionContactComponent} from '../section-contact/section-contact.component';
import {SectionHeroComponent} from '../section-hero/section-hero.component';
import {SectionPortfolioModule} from '../section-portfolio/section-portfolio.module';
import {SectionReelComponent} from '../section-reel/section-reel.component';
import {SectionService} from '../services/section.service';
import {WindowRef} from '../services/window-ref.service';
import {SiteFooterComponent} from '../site-footer/site-footer.component';
import {SiteHeaderComponent} from '../site-header/site-header.component';

import {AppComponent} from './app.component';

@NgModule({
  declarations: [
    AppComponent, SectionAboutComponent, SectionHeroComponent,
    SectionReelComponent, SiteHeaderComponent, SiteFooterComponent,
    SectionContactComponent
  ],
  imports: [
    BrowserModule, BrowserAnimationsModule, SectionPortfolioModule,
    ScrollToDirective
  ],
  providers: [WindowRef, SectionService],
  bootstrap: [AppComponent]
})
export class AppModule {
}
