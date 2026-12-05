'use strict';
/* 金融科目（初级→专业）：储蓄/复利/银行/股票/债券/基金/保险/资产配置/防骗（独立科目，不改动 econ） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./finance_topics')(course.P);
module.exports = course;
