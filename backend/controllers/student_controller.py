# In-memory storage for students
students = []

def register_student(data):
    """
    Registers a new student.
    Expected data: {"name": str, "student_id": str, "image": str}
    """
    name = data.get('name')
    student_id = data.get('student_id')
    image = data.get('image')

    if not name or not student_id:
        return {
            "success": False,
            "message": "Name and Student ID are required",
            "data": {}
        }, 400

    # Check if student_id already exists
    if any(s['student_id'] == student_id for s in students):
        return {
            "success": False,
            "message": f"Student with ID {student_id} already exists",
            "data": {}
        }, 400

    new_student = {
        "name": name,
        "student_id": student_id,
        "image": image
    }
    students.append(new_student)

    return {
        "success": True,
        "message": "Student registered successfully",
        "data": new_student
    }, 201

def get_all_students():
    """
    Returns the list of all registered students.
    """
    return {
        "success": True,
        "message": "Students retrieved successfully",
        "data": students
    }, 200
