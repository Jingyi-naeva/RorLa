'use strict';
/* App/界面操作与按钮识别科目：什么是App、UI元素、按指示操作、操作安全、AI边界（不能物理控制他人App，但可逐步指导） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./appui_topics')(course.P);
module.exports = course;
