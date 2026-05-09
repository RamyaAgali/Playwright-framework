const {test, expect}=require('@playwright/test')

test("My first Test", async function({page}){
    expect(2).toBe(2)
});
// test.skip("My second Test", async function({page}){
//     expect(12).toBe(5)
// });
test("My second Test", async function({page}){
    expect(12).toBe(12)
});
test("My Third Test", async function({page}){
    expect(15).toBe(15)
});
// test.only("My Fourth Test", async function({page}){
//     //expect("Agali Ramya").toBe("Ramya");
//     expect("Agali Ramya").toContain("Ramya");

// });
test("My Fourth Test", async function({page}){
    //expect("Agali Ramya").toBe("Ramya");
    expect("Agali Ramya").toContain("Ramya");

});
test("My FIfth Test", async function({page}){
    expect("true").toBeTruthy
});
test("My Sixth Test", async function({page}){
    expect("false").toBeFalsy
});
test("My Seventh Test", async function ({page}){
    let a = 10;
    let b = 20;
    expect(a).toBeLessThan(b);
});
// test.only("My Eighth Test", async function({page}){
//     expect("Ramya Agali".includes("Agali")).toBeFalsy()
// });

