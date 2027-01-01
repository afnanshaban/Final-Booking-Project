//1. Booking Data

//Courses Data
const courses = [
    {
        id: 1,
        name: "برمجة صفحة الويب",
        code: "MIS 231"
    },
    {
        id: 2,
        name: "قواعد البيانات",
        code: "MIS 232"
    },
    {
        id: 3,
        name: "تحليل و تصميم النظم",
        code: "MIS 311"
    }
];

// Instructors Data
const instructors = [
    {
        id: 1,
        name: "احمد علي",
        courseId: 1,
        days: ["10-01-2027", "11-01-2027"]
    },
    {
        id: 2,
        name: "لينا محمد",
        courseId: 1,
        days: ["10-01-2027"]
    },
    {
        id: 3,
        name: "محمد حسن",
        courseId: 2,
        days: ["11-01-2027"]
    },
    {
        id: 4,
        name: "سارة احمد",
        courseId: 3,
        days: ["10-01-2027", "11-01-2027"]
    }
];

// Working Hours Settings
const workSettings = {
    startHour: 8,
    endHour: 15,
    slotDuration: 20,
    breakStart: "11:00",
    breakEnd: "12:00"
};

// 2.Selected Booking Information

let selectedCourse = null;
let selectedInstructor = null;
let selectedDay = null;
let selectedTime = null;

// 3.Get HTML Elements

const coursesContainer =
document.getElementById("coursesContainer");

const instructorsContainer =
document.getElementById("instructorsContainer");

const daysContainer =
document.getElementById("dayContainer");

const timeSlots =
document.getElementById("timeSlots");

const courseSection =
document.getElementById("courseSection");

const instructorSection =
document.getElementById("instructorSection");

const daySection =
document.getElementById("daySelection");

const timeSection =
document.getElementById("timeSection");

const studentForm =
document.getElementById("studentform");

const bookingForm =
document.getElementById("bookingform");

const bookingInfo =
document.getElementById("bookingInfo");

const selectedTimeElement =
document.getElementById("selectedTime");

const message =
document.getElementById("message");

const nameError =
document.getElementById("nameError");

const idError =
document.getElementById("idError");

const emailError =
document.getElementById("emailError");

const projectError =
document.getElementById("projectError");

// 4.Local Storage

let bookings = JSON.parse(
    localStorage.getItem("bookings")
) || [];

// Save Bookings
function saveBookings() {

    localStorage.setItem(
        "bookings",
        JSON.stringify(bookings)
    );
}

// 5.Navigation Between Sections

function showSection(section) {

    courseSection.classList.add("hidden");
    instructorSection.classList.add("hidden");
    daySection.classList.add("hidden");
    timeSection.classList.add("hidden");

    section.classList.remove("hidden");
}

// Update Progress Steps
function updateSteps(activeNumber) {
    for (let i = 1; i <= 4; i++) {

        const step = document.getElementById(
            "step" + i
        );

        step.classList.toggle(
            "active",
            i === activeNumber
        );
    }
}

// 6.Display Courses

function displayCourses() {

    coursesContainer.innerHTML = "";

    courses.forEach(course => {
        const card = document.createElement("div");

        card.className = "card";

     card.innerHTML = `
        <h3>${course.name}</h3>
        <p>${course.code}</p>
        <button
        class="select-button"
        data-course-id="${course.id}">
         اختيار المساق
        </button>
        `;

        coursesContainer.appendChild(card);
    });
}

//Select Course
coursesContainer.addEventListener(
    "click",
    function(event) {
        const button = event.target.closest(
            "[data-course-id]"
        );

        if (!button) return;

        const courseId = Number(
            button.dataset.courseId
        );

        selectedCourse = courses.find(
            course => course.id === courseId
        );

        selectedInstructor = null;
        selectedDay = null;
        selectedTime = null;

        displayInstructors();

        showSection(instructorSection);

        updateSteps(2);
    }


);

// 7.Display Instructors

function displayInstructors() {
    instructorsContainer.innerHTML = "";

    const filteredInstructors = instructors.filter(
        instructor =>
            instructor.courseId === selectedCourse.id
    );

    filteredInstructors.forEach(instructor => {
        const card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `
        <h3>${instructor.name}</h3>
        <p>محاضر المساق</p>
        <button
        class="select-button"
        data-instructor-id="${instructor.id}">
            اختيار المحاضر
        </button>
        `;

        instructorsContainer.appendChild(card);
    });
}

// Select Instructor
instructorsContainer.addEventListener(
    "click",
    function(event) {
        const button = event.target.closest(
            "[data-instructor-id]"
        );

        if (!button) return;

        const instructorId = Number(
            button.dataset.instructorId
        );

        selectedInstructor = instructors.find(
            instructor =>
                instructor.id === instructorId
        );

        selectedDay = null;
        selectedTime = null;

        displayDays();

        showSection(daySection);

        updateSteps(3);
    }
);

// 8.Display Available Days

function displayDays() {
    daysContainer.innerHTML = "";
    selectedInstructor.days.forEach(day => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <h3>${day}</h3>
            <p>يوم المناقشة</p>
            <button
                class="select-button"
                data-day="${day}">
                اختيار اليوم
            </button>
        `;

     daysContainer.appendChild(card);

    });
}

// Select Day
daysContainer.addEventListener(
    "click",
    function(event) {
        const button = event.target.closest(
            "[data-day]"
        );

        if (!button) return;

        selectedDay = button.dataset.day;

        selectedTime = null;

        displayTimeSlots();

        bookingInfo.textContent =
        "المساق: " + selectedCourse.name +
        " | المحاضر: " + selectedInstructor.name +
        " | اليوم: " + selectedDay;

        showSection(timeSection);

        updateSteps(4);
    }
);

// 9.Gnerate Time Slots

// Convert Minutes to HH:MM
function formatTime(totalMinutes) {

    const hours = Math.floor(totalMinutes / 60);

    const minutes = totalMinutes % 60;

    return (
        String(hours).padStart(2, "0") +
        ":" +
        String(minutes).padStart(2, "0")
    );

}

// Generate Available Time Slots
function generateTimeSlots() {
    const slots = [];

    const startMinutes = workSettings.startHour * 60;
    const endMinutes = workSettings.endHour * 60;

    for (
        let time = startMinutes;
        time < endMinutes;
        time += workSettings.slotDuration
    ) {
        const start = formatTime(time);
        const end = formatTime(
            time + workSettings.slotDuration
            );
        

    if (
    time < 11 * 60 &&
    time + workSettings.slotDuration > 11 * 60
    ) {
    continue;
    }

    if (
    time >= 11 * 60 &&
    time < 12 * 60
    ) {
    continue;
    }

    slots.push({
        start: start,
        end: end
    });


}

return slots;

}

// Check Break Time
function isBreakTime(start, end) {
    return (
        start < workSettings.breakEnd &&
        end > workSettings.breakStart
    );


}

// 10.Display Time Slots

function displayTimeSlots() {

    timeSlots.innerHTML = "";

    studentForm.classList.add("hidden");

    const slots = generateTimeSlots();

    slots.forEach(slot => {
        const button = document.createElement("button");

        button.type = "button";

        button.className = "time-slot";

        const slotText = slot.start + " - " + slot.end;

        button.textContent = slotText;

        if (isBreakTime(slot.start, slot.end)) {
        button.classList.add("break");
        button.disabled = true;
        button.textContent = "استراحة " + slotText;
        } else {
            const isBooked = bookings.some(
                booking =>
                    booking.instructorId === selectedInstructor.id &&
                    booking.day === selectedDay &&
                    booking.start === slot.start
            );

            if (isBooked) {
                button.classList.add("booked");
                button.disabled = true;
                button.textContent = "محجوز " + slotText;
            } else {
                button.addEventListener("click", function() {
                    selectTime(slot);
                });
            }
        }

        timeSlots.appendChild(button);

    });

        }

// 11. Select Time

function selectTime(slot) {

    selectedTime = slot;

    studentForm.classList.remove("hidden");

    selectedTimeElement.textContent =
    "الموعد المختار: " +
    slot.start + " - " + slot.end;

    message.textContent = "";

    bookingForm.reset();
}

// 12. Validate Student Data

function validateStudentData(
    name,
    studentId,
    email,
    project
) {

    // مسح رسائل الاخطاء القديمة
   nameError.textContent = "";
   idError.textContent = "";
   emailError.textContent = "";
   projectError.textContent = "";

    // ازالة الاطار الاحمر القديم
   document.getElementById("studentName").classList.remove("input-error");
   document.getElementById("studentId").classList.remove("input-error");
   document.getElementById("studentEmail").classList.remove("input-error");
   document.getElementById("projectTitle").classList.remove("input-error");

   let isValid = true;

   const namePattern =
   /^[\u0600-\u06FFa-zA-Z]+(?:\s+[\u0600-\u06FFa-zA-Z]+)*$/;


    // التحقق من الاسم
    if (
        name.length < 3 ||
        name.length > 100 ||
        !namePattern.test(name)
    ) {
        nameError.textContent =
        "يرجى ادخال اسم صحيح من 3 الى 100 حرف."

        document.getElementById("studentName")
        .classList.add("input-error");

        isValid = false;
    }      

    // التحقق من الرقم الجامعي
    const idPattern = /^[0-9]{8}$/;

        if (!idPattern.test(studentId)) {
            idError.textContent =
            "الرقم الجامعي يجب ان يتكون من 8 ارقام.";

            document.getElementById("studentId")
            .classList.add("input-error");

            isValid = false;
        }
    

//  التحقق من البريد الالكتروني

if (
    email.length > 100 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
) {
    emailError.textContent =
    "يرجى ادخال بريد الكتروني صحيح.";

    document.getElementById("studentEmail")
    .classList.add("input-error");

    isValid = false;

}

        // التحقق من عنوان المشروع
       if (project.length < 5 || project.length > 100) {
        projectError.textContent =
        "عنوان المشروع يجب ان يتكون من 5 الى 100 حرف";

        document.getElementById("projectTitle")
        .classList.add("input-error");

        isValid = false;

       }

       return isValid;

}

    
//  13. confirm Booking

bookingForm.addEventListener("submit", function(event) {
event.preventDefault();

const name = document.getElementById("studentName").value.trim();
const studentId = document.getElementById("studentId").value.trim();
const email = document.getElementById("studentEmail").value.trim();
const project = document.getElementById("projectTitle").value.trim();


        // Validate Data
        const isValid = validateStudentData(
            name,
            studentId,
            email,
            project
        );

        if (!isValid) {
            message.textContent = "يرجى تصحيح البيانات المطلوبة.";

            message.className = "error-message";

            return;
        }

        message.textContent = "";

        // Check Duplicate Booking
        const duplicateBooking = bookings.some(
            booking =>
                booking.instructorId ===
            selectedInstructor.id &&

            booking.day === selectedDay &&

            booking.start === selectedTime.start
        );

        if (duplicateBooking) {
            message.textContent =
            "عذراً، هذا الموعد محجوز بالفعل.";

            message.className = "error-message";

            displayTimeSlots();

            studentForm.classList.remove("hidden");

            return;
        }

        // Create Booking Object
        const newBooking = {

            id: Date.now(),

            course: selectedCourse.name,

            courseId: selectedCourse.id,

            instructorId: selectedInstructor.id,

            day: selectedDay,

            start: selectedTime.start,

            end: selectedTime.end,

            studentName: name,

            studentId: studentId,

            email: email,

            projectTitle: project
        };

        // Save Booking

        bookings.push(newBooking);

        saveBookings();

        // Show Success Message
        message.textContent =
        "تم تأكيد الحجز بنجاح!";

        message.className = "success-message";

        // Update Time Slots
        displayTimeSlots();

        studentForm.classList.remove("hidden");


        
    }
);


// 14. Back Buttons

// Back to Courses
document.getElementById(
    "backToCourses"
).addEventListener("click", function() {

    showSection(courseSection);

    updateSteps(1);


});

// Back to Instructors
document.getElementById(
    "backToInstructors"
).addEventListener("click", function() {

    showSection(instructorSection);

    updateSteps(2);
});

// Back to Days
document.getElementById(
    "backToDays"
).addEventListener("click", function() {
    studentForm.classList.add("hidden");
    showSection(daySection);
    updateSteps(3);
});

// 15. Start Application

displayCourses();