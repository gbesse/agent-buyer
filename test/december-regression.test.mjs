import test from 'node:test';
import assert from 'node:assert/strict';
import {compare} from '../src/core.js';
test('ambiguous catalogs never supply an order candidate',()=>{
 const p={sku:'x',price:'12.00',currency:'EUR',price_basis:'excl_tax'};
 const r=compare('x',1,[{merchant:'a',data:{products:[p,p]}},{merchant:'b',data:{products:{x:p}}}]);
 assert.deepEqual(r.offers.map(x=>x.reason),['ambiguous_sku','invalid_product_list']);
});
