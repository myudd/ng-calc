import { Component, HostListener, inject, Inject } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faDeleteLeft, faDivide, faEquals, faMinus, faMultiply, faPlus, faPlusMinus, IconDefinition } from '@fortawesome/free-solid-svg-icons';
import { CalcState } from '../../services/calc-state';


export interface CalcButton { 
  func: string;
  value?: number;
  icon: string | IconDefinition;
}

@Component({
  imports: [FontAwesomeModule],
  selector: 'app-calculator',
  styleUrl: './calculator.css',
  templateUrl: './calculator.html',
})
export class Calculator {
  private calcService = inject(CalcState);
  delete = faDeleteLeft;
  divide = faDivide;
  multiply = faMultiply;
  minus = faMinus;
  plus = faPlus;
  equal = faEquals;
  plusMinus = faPlusMinus;
  
  
  private readonly btns: CalcButton[] =[
    {func: 'delete', icon: this.delete }, { func: 'clear', icon: 'AC' }, {func: '%', icon: '%'}, {func: '/', icon: this.divide},
    {func: 'num', value: 7, icon: '7'}, {func: 'num', value: 8, icon: '8'}, {func: 'num', value: 9, icon: '9'}, {func: '*', icon: this.multiply},
    {func: 'num', value: 4, icon: '4'}, {func: 'num', value: 5, icon: '5'}, {func: 'num', value: 6, icon: '6'}, {func: '-', icon: this.minus},
    {func: 'num', value: 1, icon: '1'}, {func: 'num', value: 2, icon: '2'}, {func: 'num', value: 3, icon: '3'}, {func: '+', icon: this.plus},
    { func: 'plusMinus', icon: this.plusMinus }, { func: 'num', value: 0, icon: '0' }, {func: '.', icon: '.'}, {func: 'equal', icon: this.equal}
  ];
  

  @HostListener('window:keydown', ['$event'])  
  onKey(event: KeyboardEvent): void {
    const btn = this.btns.find(btn =>
      btn.func === 'num' ?
        btn.value === +event.key :
        event.key === 'Backspace' ? btn.func === 'delete' :
        event.key === 'Delete' ? btn.func === 'delete' :
        event.key === 'Enter' ? btn.func === 'equal' :
          btn.func === event.key
    );
    
    if (!btn) return;
    this.calcService.onCalcClick(btn);
    
    
  }
}
