const express = require('express');
const router = express.Router();
const Course = require('../models/Course');

router.get('/', async (req, res) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: '课程不存在' });
    }
    res.json(course);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', async (req, res) => {
  const course = new Course({
    name: req.body.name,
    teacher: req.body.teacher,
    location: req.body.location,
    day: req.body.day,
    startTime: req.body.startTime,
    endTime: req.body.endTime,
    weekRange: req.body.weekRange,
    credits: req.body.credits,
    color: req.body.color
  });

  try {
    const newCourse = await course.save();
    res.status(201).json(newCourse);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: '课程不存在' });
    }

    if (req.body.name != null) course.name = req.body.name;
    if (req.body.teacher != null) course.teacher = req.body.teacher;
    if (req.body.location != null) course.location = req.body.location;
    if (req.body.day != null) course.day = req.body.day;
    if (req.body.startTime != null) course.startTime = req.body.startTime;
    if (req.body.endTime != null) course.endTime = req.body.endTime;
    if (req.body.weekRange != null) course.weekRange = req.body.weekRange;
    if (req.body.credits != null) course.credits = req.body.credits;
    if (req.body.color != null) course.color = req.body.color;

    const updatedCourse = await course.save();
    res.json(updatedCourse);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) {
      return res.status(404).json({ message: '课程不存在' });
    }
    res.json({ message: '课程已删除' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;