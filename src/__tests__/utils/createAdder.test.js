const createAdder = require('../../utils/createAdder');
describe('createAdder', () => {
    test('adds 5 + 5 = 10', () => {
      const add5 = createAdder(5);
      expect(add5(5)).toBe(10);
    });
  
    test('adds 5 + 12 = 17', () => {
      const add5 = createAdder(5);
      expect(add5(12)).toBe(17);
    });
  
    test('works with zero and negative numbers', () => {
      const add0 = createAdder(0);
      expect(add0(42)).toBe(42);
      expect(add0(0)).toBe(0);
  
      const addNeg3 = createAdder(-3);
      expect(addNeg3(10)).toBe(7);
      expect(addNeg3(-5)).toBe(-8);
    });
    test('handles Infinity correctly', () => {
        const addInf = createAdder(Infinity);
        expect(addInf(100)).toBe(Infinity);
        expect(addInf(-100)).toBe(Infinity);
      
        const addNegInf = createAdder(-Infinity);
        expect(addNegInf(50)).toBe(-Infinity);
      });
      test('works with floating-point numbers', () => {
        const add1_5 = createAdder(1.5);
        expect(add1_5(2.3)).toBeCloseTo(3.8);
      });
  });