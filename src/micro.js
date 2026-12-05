'use strict';
/* 微生物与细胞科目：菌种、细菌、病毒、真菌、细胞结构、原核/真核、微生物与生态食品（独立科目，纯科学教育） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./micro_topics')(course.P);
module.exports = course;
