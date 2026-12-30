export function plus(num1: number, num2: number): number {
    return num1+num2;
}
export function minus(num1: number, num2: number): number {
    return num1-num2;
}
export function multiply(num1: number, num2: number): number {
    return num1*num2;
}
export function divide(num1: number, num2: number): number {
    return num1/num2;
}
export function percent(num1: number): number {
    return num1 / 100;
}
export function changeSign(value: number): number{
    return -value;
}
export function del(num1: number): number {    
    return Number(num1.toString().slice(0, -1));
}