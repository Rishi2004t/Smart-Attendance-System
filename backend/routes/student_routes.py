from flask import Blueprint, request, jsonify
from controllers.student_controller import register_student, get_all_students

student_bp = Blueprint('student_bp', __name__)

@student_bp.route('/register-student', methods=['POST'])
def register():
    data = request.get_json()
    response, status_code = register_student(data)
    return jsonify(response), status_code

@student_bp.route('/students', methods=['GET'])
def get_students():
    response, status_code = get_all_students()
    return jsonify(response), status_code
