import { OnInit, Component, EventEmitter, Input, Output } from '@angular/core';
import { Letter, armenianAlphabet } from '../../../model/alphabet.model';
import { Word } from '../../../model/wordlist.model';

@Component({
    selector: 'app-matching-excercise',
    templateUrl: './matching-excercise.component.html',
    styleUrls: ['./matching-excercise.component.scss'],
    standalone: false
})
export class MatchingExcerciseComponent<T extends Letter | Word> implements OnInit {

  @Input() questions: T[] = [];
  @Input() matchCapitals = false;
  @Output() exerciseFinished = new EventEmitter();
  public letterQuestions: boolean = false;

  public clickedQuestion?: T;
  public clickedAnswer?: T;
  public lastError?: {first: number, second: number};

  public questionShuffle: number[] = [];
  public answerShuffle: number[] = [];

  public finishedQuestions: T[] = [];
  public succesMessage = '';

  ngOnInit(): void {
    this.init();
  }

  private init(): void {
    this.questionShuffle = this.shuffledNumbers(this.questions.length);
    this.answerShuffle = this.shuffledNumbers(this.questions.length);
    this.letterQuestions = !!this.questions.find(q => ('lowercase' in q));
    this.finishedQuestions = [];
  }

  private shuffledNumbers(size: number) {
    const indices: number[] = [];
    for (let i = 0; i < size; i++) {
      indices.push(i);
    }
    return indices.sort(() => Math.random() - 0.5);
  }

  public questionPart(q: T) {
    if ('lowercase' in q) {
      return q.lowercase;
    } else {
      return q.word;
    }
  }

  public answerPart(q: T) {
    if ('lowercase' in q) {
      return this.matchCapitals ? q.uppercase : q.latin;
    } else {
      return this.wordToLatin(q.word);
    }
  }

  public onQuestionClicked(question: T) {
    this.onOptionClicked(question, 'clickedQuestion');
  }
  public onAnswerClicked(question: T) {
    this.onOptionClicked(question, 'clickedAnswer');
  }
  private onOptionClicked(question: T, fieldName: 'clickedQuestion' | 'clickedAnswer') {
    this.lastError = undefined;
    if(this.finishedQuestions.includes(question)) { this[fieldName] = undefined; return; }
    this[fieldName] = this[fieldName] === question ? undefined : question;
    this.match();
  }

  private match() {
    if(!this.clickedQuestion || !this.clickedAnswer) { return; }
    if(this.clickedQuestion === this.clickedAnswer) {
      this.finishedQuestions.push(this.clickedQuestion);
      this.setSuccesMessage(this.clickedQuestion);
    } else {
      this.lastError = undefined;

      this.lastError = {first: this.questions.indexOf(this.clickedQuestion), second: this.questions.indexOf(this.clickedAnswer)};
      this.succesMessage = '';
    }
    this.clickedQuestion = undefined;
    this.clickedAnswer = undefined;
  }

  private wordToLatin(word: string) {
    const letters: string[] = [];
    for (let i = 0; i < word.length; i++) {
      letters.push(word.charAt(i));
    }
    let result = '';
    letters.forEach(letter => {
      result += (armenianAlphabet.find(a => a.lowercase === letter || a.uppercase === letter)?.latin ?? '?');
    });
    return result;
  }

  setSuccesMessage(q: T): void {
    if ('lowercase' in q) {
      this.succesMessage = `Gevonden: ${q.name}. Armeens: ${q.uppercase}/${q.lowercase}, Latijns: ${q.latin}. ${q.explanation??''}`;
    } else {
      this.succesMessage = `Gevonden: ${q.word}. In Latijn geschreven als ${this.wordToLatin(q.word)}. Betekenis: ${q.meaning}.`;
    }
  }

  public isFinished(): boolean {
    return this.finishedQuestions.length === this.questions.length;
  }

  onFinishedClicked() {
    if (this.isFinished()) {
      this.init(); // Reset in case component will be reused
      this.exerciseFinished.emit();
    }

  }
}
