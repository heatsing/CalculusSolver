import { describe, expect, it } from "vitest";
import { compile, integral } from "@/components/calculator/desk/engine";
import { computeTool } from "@/components/calculator/desk/instruments";
import { calculatorPages } from "@/data/calculator-pages";
import { calculatorChecks } from "@/data/calculator-checks";
import { formatFractionDecimal } from "@/lib/fractions";
import { divisionTrace } from "@/components/fractions/fraction-worked-check";

describe("scientific keypad", () => {
  it.each([["2+3×4",14],["-2^2",-4],["2^-3",0.125],["5!",120],["npr(5,2)",20],["ncr(5,2)",10],["logb(81,3)",4],["root(-8,3)",-2],["sin(30)",0.5],["2(3+4)",14],["3E-2",0.03],["E+e",5+Math.E]] as const)("evaluates %s",(input,result)=>{
    expect(compile(input)({angle:"DEG",registers:{reg_e:5}})).toBeCloseTo(result,10);
  });
  it("resolves the quick variables while preserving graph coordinates, memory and Euler’s number", () => {
    const state = { x: 2, y: 3, m: 4, registers: { x: 100, y: 50, z: 3, t: 5, reg_e: 8 } };
    expect(compile("2z + t + m + x + y")(state)).toBe(165);
    expect(compile("t*x + z*y", ["x", "y"])(state)).toBe(19);
    expect(compile("tanh(0) + E + e")(state)).toBeCloseTo(8 + Math.E);
    expect(() => compile("z + 1")({})).toThrow("Store a value");
  });
  it("rejects invalid real operations",()=>{
    for(const expr of ["1/0","sqrt(-1)","tan(90)","logb(8,1)","ncr(2,3)","2..3"]) expect(()=>compile(expr)({angle:"DEG"})).toThrow();
  });
  it("preserves the direction of the integration bounds",()=>{
    expect(integral(x=>x*x,3,0)).toBeCloseTo(-9,10);
  });
  it.each([
    ["matrix",["Determinant","[[1,2],[3,4]]"],"-2"],["vector",["Dot product","[1,2,3]","[4,5,6]"],"32"],
    ["complex",["(3+4i)*(2-i)"],"10 + 5i"],["base",["Hexadecimal","FF"],"Decimal  255"],
    ["fraction",["-7","3"],"Mixed  -2 1/3"],["sum",["Sum (Σ)","x^2","1","5"],"55"]
  ] as const)("runs %s",async (key,values,result)=>{
    expect(await computeTool(key,[...values],{angle:"DEG"})).toContain(result);
  });
});

describe("worked examples",()=>{
  it("supplies a topic-specific check on every registered calculator",()=>{
    expect(Object.keys(calculatorChecks).sort()).toEqual(calculatorPages.map(page=>page.slug).sort());
  });
  it("distinguishes exact repeating digits from a rounded final digit",()=>{
    expect(divisionTrace(1,6)).toMatchObject({prefix:"1",cycle:"6"});
    expect(divisionTrace(7,4)).toMatchObject({whole:1,prefix:"75",cycle:""});
    expect(divisionTrace(1,7)).toMatchObject({prefix:"",cycle:"142857"});
    expect(formatFractionDecimal(2,3)).toBe("0.666666…");
  });
});
