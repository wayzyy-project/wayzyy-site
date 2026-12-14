import { test } from "node:test";
import assert from "node:assert/strict";
import { img, imgSet, r2ToOriginal, R2_PUBLIC } from "../src/lib/img";

const S = "https://eitpwcnsoshweoqzusdk.supabase.co/storage/v1/object/public/";
const photo = S + "property-images/abc/1.jpg";

test("listing photo with a width -> R2 resized WebP", () => {
  assert.equal(img(photo, 640), R2_PUBLIC + "property-images/resized/900/abc/1.jpg.webp");
  assert.equal(img(photo, 200), R2_PUBLIC + "property-images/resized/320/abc/1.jpg.webp");
  assert.equal(img(photo, 5000), R2_PUBLIC + "property-images/resized/1600/abc/1.jpg.webp");
});
test("no width, other buckets, other hosts", () => {
  assert.equal(img(photo), R2_PUBLIC + "property-images/abc/1.jpg");
  assert.equal(img(S + "avatars/u.png", 100), R2_PUBLIC + "avatars/u.png");
  assert.equal(img("https://a0.muscache.com/x.jpg", 640), "https://a0.muscache.com/x.jpg");
  assert.equal(img(null), "");
});
test("srcSet lists the stored sizes", () => {
  assert.match(imgSet(photo).srcSet ?? "", /resized\/320\/.* 320w, .*resized\/900\/.* 900w, .*resized\/1600\/.* 1600w/);
});
test("fallback maps R2 back to the Supabase original", () => {
  assert.equal(r2ToOriginal(img(photo, 640)), photo);
  assert.equal(r2ToOriginal(img(S + "avatars/u.png")), S + "avatars/u.png");
});
