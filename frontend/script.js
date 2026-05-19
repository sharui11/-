const API_BASE_URL = 'http://localhost:5000/api/courses';

const timeSlots = ['08:00', '08:50', '10:00', '10:50', '11:40', '14:00', '14:50', '16:00', '16:50', '17:40', '19:00', '19:50'];
const dayNames = ['', '周一', '周二', '周三', '周四', '周五', '周六', '周日'];

let courses = [];

async function fetchCourses() {
    try {
        const response = await fetch(API_BASE_URL);
        courses = await response.json();
        renderSchedule();
        renderCourseList();
    } catch (error) {
        console.error('获取课程失败:', error);
    }
}

function getSlotIndex(time) {
    return timeSlots.indexOf(time);
}

function getSlotHeight(startIndex, endIndex) {
    return (endIndex - startIndex) * 60;
}

function getSlotTop(index) {
    return 40 + index * 60;
}

function renderSchedule() {
    for (let day = 1; day <= 7; day++) {
        const dayBody = document.getElementById(`day-${day}`);
        dayBody.innerHTML = '';
        
        const dayCourses = courses.filter(course => course.day === day);
        
        dayCourses.forEach(course => {
            const startIndex = getSlotIndex(course.startTime);
            const endIndex = getSlotIndex(course.endTime);
            
            if (startIndex === -1 || endIndex === -1) return;
            
            const courseBlock = document.createElement('div');
            courseBlock.className = 'course-block';
            courseBlock.style.top = `${getSlotTop(startIndex)}px`;
            courseBlock.style.height = `${getSlotHeight(startIndex, endIndex)}px`;
            courseBlock.style.backgroundColor = course.color;
            
            courseBlock.innerHTML = `
                <h4>${course.name}</h4>
                <p>${course.teacher}</p>
                <p>${course.location}</p>
            `;
            
            courseBlock.addEventListener('click', () => openEditModal(course));
            dayBody.appendChild(courseBlock);
        });
    }
}

function renderCourseList() {
    const container = document.getElementById('course-list-container');
    
    if (courses.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-calendar-times"></i>
                <p>暂无课程，点击上方按钮添加课程</p>
            </div>
        `;
        return;
    }
    
    const courseCards = courses.map(course => `
        <div class="course-card">
            <h3 style="color: ${course.color}">${course.name}</h3>
            <p><i class="fas fa-user"></i> ${course.teacher}</p>
            <p><i class="fas fa-map-marker-alt"></i> ${course.location}</p>
            <p><i class="fas fa-clock"></i> ${dayNames[course.day]} ${course.startTime}-${course.endTime}</p>
            <p><i class="fas fa-book-open"></i> ${course.weekRange}</p>
            <p><i class="fas fa-star"></i> ${course.credits} 学分</p>
            <div class="card-actions">
                <button class="btn btn-edit" onclick="openEditModal(${JSON.stringify(course).replace(/"/g, '&quot;')})">
                    <i class="fas fa-edit"></i> 编辑
                </button>
                <button class="btn btn-delete" onclick="deleteCourse('${course._id}')">
                    <i class="fas fa-trash"></i> 删除
                </button>
            </div>
        </div>
    `).join('');
    
    container.innerHTML = `<div class="course-cards">${courseCards}</div>`;
}

async function saveCourse(event) {
    event.preventDefault();
    
    const courseId = document.getElementById('course-id').value;
    const courseData = {
        name: document.getElementById('course-name').value,
        teacher: document.getElementById('course-teacher').value,
        location: document.getElementById('course-location').value,
        day: parseInt(document.getElementById('course-day').value),
        startTime: document.getElementById('course-start-time').value,
        endTime: document.getElementById('course-end-time').value,
        weekRange: document.getElementById('course-week-range').value,
        credits: parseInt(document.getElementById('course-credits').value),
        color: document.getElementById('course-color').value
    };
    
    try {
        if (courseId) {
            await fetch(`${API_BASE_URL}/${courseId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(courseData)
            });
        } else {
            await fetch(API_BASE_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(courseData)
            });
        }
        
        closeModal();
        fetchCourses();
    } catch (error) {
        console.error('保存课程失败:', error);
        alert('保存失败，请重试');
    }
}

async function deleteCourse(id) {
    if (!confirm('确定要删除这门课程吗？')) return;
    
    try {
        await fetch(`${API_BASE_URL}/${id}`, { method: 'DELETE' });
        fetchCourses();
    } catch (error) {
        console.error('删除课程失败:', error);
        alert('删除失败，请重试');
    }
}

function openAddModal() {
    document.getElementById('modal-title').textContent = '添加课程';
    document.getElementById('course-form').reset();
    document.getElementById('course-id').value = '';
    document.getElementById('modal').classList.add('show');
}

function openEditModal(course) {
    document.getElementById('modal-title').textContent = '编辑课程';
    document.getElementById('course-id').value = course._id;
    document.getElementById('course-name').value = course.name;
    document.getElementById('course-teacher').value = course.teacher;
    document.getElementById('course-location').value = course.location;
    document.getElementById('course-day').value = course.day;
    document.getElementById('course-start-time').value = course.startTime;
    document.getElementById('course-end-time').value = course.endTime;
    document.getElementById('course-week-range').value = course.weekRange;
    document.getElementById('course-credits').value = course.credits;
    document.getElementById('course-color').value = course.color;
    document.getElementById('modal').classList.add('show');
}

function closeModal() {
    document.getElementById('modal').classList.remove('show');
}

document.getElementById('add-course-btn').addEventListener('click', openAddModal);
document.getElementById('refresh-btn').addEventListener('click', fetchCourses);
document.getElementById('close-modal').addEventListener('click', closeModal);
document.getElementById('cancel-btn').addEventListener('click', closeModal);
document.getElementById('course-form').addEventListener('submit', saveCourse);

document.getElementById('modal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('modal')) {
        closeModal();
    }
});

document.addEventListener('DOMContentLoaded', fetchCourses);