'use strict';
/* 笑话与幽默科目：笑话/冷笑话/黑色幽默、开玩笑的时机与边界、只按用户反应反应（独立科目，纯科普） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./humor_topics')(course.P);
module.exports = course;
