import { Injectable } from '@angular/core';
import { plus, minus, changeSign, divide, multiply, del, percent } from '../calc-functions/calculator-engine';
import { CalcButton } from '../components/calculator/calculator';

@Injectable({
    providedIn: 'root',
})
export class CalcState {
    prevValue: number | null  = null;
    value: number = 0;
    decimal: string = '0';
    isFloated: boolean = false;
    float: number = 0;
    isFirstSign: boolean = true;
    pendingOperation: string = '';
    operation: string = '';
    
    onCalcClick(btn: CalcButton) {
        
        if (btn.func === 'num' || btn.func === '.') {
            if (btn.func === '.') {
                if (this.isFloated) return;
                this.decimal = `${this.isFirstSign ? '0.' : `${this.value}.`}`;
                this.isFloated = true;
                this.isFirstSign = false;
                this.value = +this.decimal;
                
            }
            if (!this.isFirstSign) {
                
                if (this.isFloated && btn.value) {
                    
                    this.decimal += btn.value;
                    this.value = Number(this.decimal);
                } else if (btn.func !== '.') {
                    this.value = Number(`${this.value}${btn.value}`);
                }
                           
            } else {
                
                this.isFirstSign = false;
                this.value = +btn.value!;
            }


        } else {
            if (btn.func === 'delete' && !this.isFirstSign) {
                this.value = del(this.value);
            }
            if (btn.func === 'clear') {
                this.value = 0;
                this.prevValue = 0;
                this.float = 0;
                this.operation = '0';
            }
            if (btn.func === 'plusMinus') {
                this.value = changeSign(this.value);
            }
            if (btn.func  === '%') {
                this.value = percent(this.value);
                this.prevValue = this.value;
            }
            
            if (btn.func !== 'delete' &&
                btn.func !== 'clear' &&
                btn.func !== 'plusMinus' && 
                btn.func !== '%' && 
                btn.func !== '.') {

                if (this.pendingOperation.length > 0 && this.prevValue !== null && !this.isFirstSign) {
                    if (this.pendingOperation === '+') {
                        this.prevValue = plus(+this.prevValue, +this.value)
                    } else if (this.pendingOperation === '-') {
                        this.prevValue = minus(+this.prevValue, +this.value)
                    } else if (this.pendingOperation === '*') {
                        this.prevValue = multiply(+this.prevValue, +this.value)
                    }  else if (this.pendingOperation === '/') {
                        if (this.value !== 0) {
                            this.prevValue = divide(+this.prevValue, +this.value);
                        } else {
                            alert('Упс.. На 0 не можна ділити.');
                            return;
                        }
                    } 
                    this.operation += ` ${this.pendingOperation} ${this.value} `;

                } else if(this.prevValue === null){
                    this.prevValue = this.value;
                    this.operation = ` ${this.value}`
                }
                
                this.pendingOperation = btn.func;
                this.value = this.prevValue;
                this.float = 0;
                this.isFirstSign = true;
                this.isFloated = false;
                
                
            if (btn.func === 'equal') {    
                this.value = this.prevValue!;
                this.pendingOperation = '';
            }
                
            }
            
                

        }
        
    }
}
