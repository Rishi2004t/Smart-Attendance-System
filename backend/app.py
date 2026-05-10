from flask import Flask
from flask_cors import CORS
from routes.student_routes import student_bp
from routes.attendance_routes import attendance_bp

def create_app():
    app = Flask(__name__)
    
    # Enable Cross-Origin Resource Sharing
    CORS(app)

    # Register Blueprints with /api prefix
    app.register_blueprint(student_bp, url_prefix='/api')
    app.register_blueprint(attendance_bp, url_prefix='/api')

    @app.route('/')
    def index():
        return {
            "success": True,
            "message": "Smart Attendance System API is running",
            "data": {}
        }

    return app

if __name__ == '__main__':
    app = create_app()
    # Run the server on port 5000
    app.run(host='0.0.0.0', port=5000, debug=True)
