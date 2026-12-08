 const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  
  const timeSlots = [
    { time: "08:00 - 09:00", type: "class" },
    { time: "09:00 - 10:00", type: "class" },
    { time: "10:00 - 10:30", type: "break", label: "SHORT BREAK" },
    { time: "10:30 - 11:30", type: "class" },
    { time: "11:30 - 12:30", type: "class" },
    { time: "12:30 - 14:00", type: "break", label: "LUNCH BREAK" },
    { time: "14:00 - 15:00", type: "class" },
    { time: "15:00 - 16:00", type: "class" }
  ];

  // Pre-filled balanced study schedule with all 8 subjects
  const defaultSchedule = {
    "Monday_08:00 - 09:00": "Maths",
    "Monday_09:00 - 10:00": "English",
    "Monday_10:30 - 11:30": "Physics",
    "Monday_11:30 - 12:30": "CRE",
    "Monday_14:00 - 15:00": "Computer",
    "Monday_15:00 - 16:00": "Science",

    "Tuesday_08:00 - 09:00": "Chemistry",
    "Tuesday_09:00 - 10:00": "Maths",
    "Tuesday_10:30 - 11:30": "Biology",
    "Tuesday_11:30 - 12:30": "English",
    "Tuesday_14:00 - 15:00": "Physics",
    "Tuesday_15:00 - 16:00": "CRE",

    "Wednesday_08:00 - 09:00": "Biology",
    "Wednesday_09:00 - 10:00": "Computer",
    "Wednesday_10:30 - 11:30": "Maths",
    "Wednesday_11:30 - 12:30": "Chemistry",
    "Wednesday_14:00 - 15:00": "English",
    "Wednesday_15:00 - 16:00": "Science",

    "Thursday_08:00 - 09:00": "Physics",
    "Thursday_09:00 - 10:00": "CRE",
    "Thursday_10:30 - 11:30": "English",
    "Thursday_11:30 - 12:30": "Maths",
    "Thursday_14:00 - 15:00": "Biology",
    "Thursday_15:00 - 16:00": "Computer",

    "Friday_08:00 - 09:00": "Science",
    "Friday_09:00 - 10:00": "Chemistry",
    "Friday_10:30 - 11:30": "Computer",
    "Friday_11:30 - 12:30": "Physics",
    "Friday_14:00 - 15:00": "Maths",
    "Friday_15:00 - 16:00": "Biology",

    "Saturday_08:00 - 09:00": "Maths",
    "Saturday_09:00 - 10:00": "English",
    "Saturday_10:30 - 11:30": "Chemistry",
    "Saturday_11:30 - 12:30": "CRE"
  };

  let schedule = JSON.parse(localStorage.getItem("studyTimetable_v1")) || { ...defaultSchedule };

  function renderTable() {
    const tbody = document.getElementById("timetableBody");
    tbody.innerHTML = "";

    timeSlots.forEach(slot => {
      const row = document.createElement("tr");

      if (slot.type === "break") {
        row.className = "break-row";
        row.innerHTML = `<td class="time-col">${slot.time}</td><td colspan="${days.length}">${slot.label}</td>`;
      } else {
        let rowHTML = `<td class="time-col">${slot.time}</td>`;

        days.forEach(day => {
          const key = `${day}_${slot.time}`;
          const subject = schedule[key] || "";
          const colorClass = subject ? `subject-cell sub-${subject}` : "";
          const titleAttr = subject ? `title="Click to remove ${subject}"` : "";

          rowHTML += `<td class="${colorClass}" onclick="removeSubject('${key}')" ${titleAttr}>${subject}</td>`;
        });

        row.innerHTML = rowHTML;
      }

      tbody.appendChild(row);
    });
  }

  function addSubject() {
    const day = document.getElementById("daySelect").value;
    const time = document.getElementById("timeSelect").value;
    const subject = document.getElementById("subjectSelect").value;

    const key = `${day}_${time}`;
    schedule[key] = subject;
    saveAndRender();
  }

  function removeSubject(key) {
    if (schedule[key] && confirm(`Remove ${schedule[key]} from this slot?`)) {
      delete schedule[key];
      saveAndRender();
    }
  }

  function resetDefault() {
    if (confirm("Restore the default study timetable?")) {
      schedule = { ...defaultSchedule };
      saveAndRender();
    }
  }

  function clearTimetable() {
    if (confirm("Clear all subjects from the timetable?")) {
      schedule = {};
      saveAndRender();
    }
  }

  function saveAndRender() {
    localStorage.setItem("studyTimetable_v1", JSON.stringify(schedule));
    renderTable();
  }

  renderTable();