'use strict';
/* 故事创作 - 小说/剧情/角色扮演写作知识库（独立科目） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./story_topics')(course.P);
module.exports = course;
