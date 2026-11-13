import {Component} from '@angular/core';
import {armenianAlphabet} from '../../model/alphabet.model';
import {LetterComponent} from "../letter/letter.component";

@Component({
  selector: 'app-alphabet-page',
  templateUrl: './alphabet-page.html',
  styleUrls: ['./alphabet-page.scss'],
  imports: [LetterComponent]
})
export class AlphabetPage {
  public alphabet = armenianAlphabet;
}
