import { OnInit, Component, EventEmitter, Input, Output } from '@angular/core';
import { Letter, shuffle } from '../../../model/alphabet.model';

@Component({
    selector: 'app-matching-excercise',
    templateUrl: './matching-excercise.html',
    styleUrls: ['./matching-excercise.scss']
})
export class MatchingExcercise implements OnInit {

  @Input() questions: Letter[] = [];
  @Input() matchCapitals = false;
  @Output() exerciseFinished = new EventEmitter();

  public clickedQuestion?: Letter;
  public clickedAnswer?: Letter;
  public lastError?: {first: number, second: number};

  public questionShuffle: number[] = [];
  public answerShuffle: number[] = [];

  public finishedQuestions: Letter[] = [];
  public succesMessage = '';

  ngOnInit(): void {
    this.init();
  }

  private init(): void {
    this.questionShuffle = this.shuffledNumbers(this.questions.length);
    this.answerShuffle = this.shuffledNumbers(this.questions.length);
    this.finishedQuestions = [];
  }

  private shuffledNumbers(size: number) {
    return shuffle([...Array(size).keys()]);
  }

  public answerPart(q: Letter) {
    return this.matchCapitals ? q.uppercase : q.latin;
  }

  public onQuestionClicked(question: Letter) {
    this.onOptionClicked(question, 'clickedQuestion');
  }
  public onAnswerClicked(question: Letter) {
    this.onOptionClicked(question, 'clickedAnswer');
  }
  private onOptionClicked(question: Letter, fieldName: 'clickedQuestion' | 'clickedAnswer') {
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
      this.lastError = {first: this.questions.indexOf(this.clickedQuestion), second: this.questions.indexOf(this.clickedAnswer)};
      this.succesMessage = '';
    }
    this.clickedQuestion = undefined;
    this.clickedAnswer = undefined;
  }

  setSuccesMessage(q: Letter): void {
    this.succesMessage = `Gevonden: ${q.name}. Armeens: ${q.uppercase}/${q.lowercase}, Latijns: ${q.latin}. ${q.explanation??''}`;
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
