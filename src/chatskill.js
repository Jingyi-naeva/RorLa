'use strict';
/* 全类型聊天技巧科目：正常/风趣/逗趣/智慧/绅士淑女/安全玩笑/倾听/鼓励/共情/提问/雷区/救场/收尾（独立科目，纯科普） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./chatskill_topics')(course.P);
module.exports = course;
