import { TestBed } from '@angular/core/testing';
import { CalcState } from './calc-state';

describe('CalcState', () => {
  let service: CalcState;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CalcState);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
