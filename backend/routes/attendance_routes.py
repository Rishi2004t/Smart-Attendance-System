from flask import Blueprint, request, jsonify
from controllers.attendance_controller import mark_attendance, get_attendance_history

attendance_bp = Blueprint('attendance_bp', __name__)

@attendance_bp.route('/mark-attendance', methods=['POST'])
def mark():
    data = request.get_json()
    response, status_code = mark_attendance(data)
    return jsonify(response), status_code

@attendance_bp.route('/attendance', methods=['GET'])
def get_attendance():
    response, status_code = get_attendance_history()
    return jsonify(response), status_code
