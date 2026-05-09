# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: sample.spec.js >> My second Test
- Location: tests/sample.spec.js:9:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 5
Received: 12
```

# Test source

```ts
  1  | const {test, expect}=require('@playwright/test')
  2  | 
  3  | test("My first Test", async function({page}){
  4  |     expect(2).toBe(2)
  5  | });
  6  | // test.skip("My second Test", async function({page}){
  7  | //     expect(12).toBe(5)
  8  | // });
  9  | test("My second Test", async function({page}){
> 10 |     expect(12).toBe(5)
     |                ^ Error: expect(received).toBe(expected) // Object.is equality
  11 | });
  12 | test("My Third Test", async function({page}){
  13 |     expect(15).toBe(15)
  14 | });
  15 | // test.only("My Fourth Test", async function({page}){
  16 | //     //expect("Agali Ramya").toBe("Ramya");
  17 | //     expect("Agali Ramya").toContain("Ramya");
  18 | 
  19 | // });
  20 | test("My Fourth Test", async function({page}){
  21 |     //expect("Agali Ramya").toBe("Ramya");
  22 |     expect("Agali Ramya").toContain("Ramya");
  23 | 
  24 | });
  25 | test("My FIfth Test", async function({page}){
  26 |     expect("true").toBeTruthy
  27 | });
  28 | test("My Sixth Test", async function({page}){
  29 |     expect("false").toBeFalsy
  30 | });
  31 | test("My Seventh Test", async function ({page}){
  32 |     let a = 10;
  33 |     let b = 20;
  34 |     expect(a).toBeLessThan(b);
  35 | });
  36 | 
  37 | 
```