'use strict';
/* 世界知识 - 地理各国/生物/科学/艺术建筑/物品材质 全景独立科目 */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./world_geo_topics')(course.P);
require('./world_bio_topics')(course.P);
require('./world_science_topics')(course.P);
require('./world_art_topics')(course.P);
require('./world_objects_topics')(course.P);
module.exports = course;
