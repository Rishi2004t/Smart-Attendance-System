from datetime import datetime
from controllers.student_controller import students

# In-memory storage for attendance records
attendance_records = []

def mark_attendance(data):
    """
    Marks attendance for a student.
    Expected data: {"name": str, "student_id": str}
    Prevents duplicate entry for the same student on the same day.
    """
    print("Received data:", data)
    name = data.get('name')
    
    if not name:
        return {
            "success": False,
            "message": "Student name is required",
            "data": {}
        }, 400

    # Extract student_id from data if present, otherwise try to find it in registered students
    student_id = data["student_id"] if "student_id" in data else "UNKNOWN"
    
    if student_id == "UNKNOWN":
        student = next((s for s in students if s['name'] == name), None)
        if student:
            student_id = student['student_id']

    now = datetime.now()
    today_date = now.strftime("%Y-%m-%d")
    current_time = now.strftime("%H:%M:%S")

    # Check for duplicate entry for the same student on the same day
    for record in attendance_records:
        if record['name'] == name and record['date'] == today_date:
            return {
                "success": False,
                "message": f"Attendance already marked for {name} today",
                "data": {}
            }, 400

    new_attendance = {
        "name": name,
        "student_id": student_id,
        "date": today_date,
        "time": current_time
    }
    attendance_records.append(new_attendance)

    return {
        "success": True,
        "message": f"Attendance marked for {name}",
        "data": new_attendance
    }, 201

def get_attendance_history():
    """
    Returns the list of all attendance records.
    """
    return {
        "success": True,
        "message": "Attendance history retrieved successfully",
        "data": attendance_records
    }, 200
