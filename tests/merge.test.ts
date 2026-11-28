import { expect, test } from "vitest";
import { merge } from "../src/merge.js";

test("merge all three arrays", () => {
  expect(merge([1,2,3], [6,5,4], [7,8,9])).toEqual([1,2,3,4,5,6,7,8,9]);
});

test("duplicate number", () => {
  expect(merge([1,1,2], [3,2,2], [5,5,6])).toEqual([1,1,2,2,2,3,5,5,6]);
});

test("difference dimension", () => {
  expect(merge([1,2], [3,2,1], [5,5,6,7,8])).toEqual([1,1,2,2,3,5,5,6,7,8]);
});

test("negative number and zero", () => {
  expect(merge([0,1,2], [1,0,-5], [-4,-3,-2,-1])).toEqual([-5,-4,-3,-2,-1,0,0,1,1,2]);
});

test("empty array", () => {
  expect(merge([], [2,1], [3,4])).toEqual([1,2,3,4]);
});

test("all arrays are empty", () => {
  expect(merge([], [], [])).toEqual([]);
});

test("one value per array", () => {
  expect(merge([2], [1], [5])).toEqual([1,2,5]);
});