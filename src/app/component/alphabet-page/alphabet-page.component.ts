import {Component, HostListener, OnInit } from '@angular/core';
import { armenianAlphabet } from 'src/app/model/alphabet.model';

@Component({
    selector: 'app-alphabet-page',
    templateUrl: './alphabet-page.component.html',
    styleUrls: ['./alphabet-page.component.scss'],
    standalone: false
})
export class AlphabetPageComponent implements OnInit {

  public alphabet = armenianAlphabet;
  maxWidth = "32rem";


  ngOnInit(): void {
    this.onResize();
  }

  @HostListener('window:resize', ['$event'])
  onResize() {
    this.maxWidth = this.getMaxWidth();
  }

  getMaxWidth(): string {
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
    const letter = rem * 6.5;
    let maxwidth = window.innerWidth - (1.5 * rem);
    console.log(rem, letter, maxwidth);
    maxwidth = maxwidth - (maxwidth % letter) + 0.5*rem;

    maxwidth = Math.min(maxwidth, letter * 10 + 0.5 * rem);

    console.log(maxwidth);
    return `${maxwidth}px`;
  }

}
