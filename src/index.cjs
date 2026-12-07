'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	checkDebarredCompany: { path: "/rest/debarred_company", method: "POST" },
};

/** 부정당제재 업체 조회 */
function checkDebarredCompany(input, options) {
	return request(OPS.checkDebarredCompany, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		checkDebarredCompany: bind(checkDebarredCompany),
	};
}

module.exports = checkDebarredCompany;
module.exports.default = checkDebarredCompany;
Object.assign(module.exports, { checkDebarredCompany, createClient, ApickError });
