import os
import cv2
import numpy as np
import requests
import time
import face_recognition

# --- Configuration ---
SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
DATASET_PATH = os.path.join(SCRIPT_DIR, "..", "dataset")
API_URL = "http://127.0.0.1:5000/api/mark-attendance"

def load_dataset(path):
    """
    Loads images from the dataset folder and extracts 128-d embeddings using face_recognition.
    """
    known_encodings = []
    known_names = []

    if not os.path.exists(path):
        print(f"Error: Dataset path '{path}' not found.")
        return [], []

    print("Loading dataset and extracting embeddings...")
    
    for person_name in os.listdir(path):
        person_folder = os.path.join(path, person_name)
        if not os.path.isdir(person_folder): continue
        if "_" not in person_name: continue

        print(f"Processing: {person_name}")
        for img_name in os.listdir(person_folder):
            img_path = os.path.join(person_folder, img_name)
            
            try:
                # Load image using OpenCV to ensure compatibility
                image = cv2.imread(img_path)
                if image is None:
                    print(f"   [Error] Could not read image: {img_name}")
                    continue
                
                # Convert to RGB (Required by face_recognition)
                rgb_img = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
                
                # Extract 128-d embeddings
                encodings = face_recognition.face_encodings(rgb_img)
                
                if encodings:
                    known_encodings.append(encodings[0])
                    known_names.append(person_name)
                    print(f"   [OK] Encoding extracted: {img_name}")
                else:
                    print(f"   [Warning] No face found in {img_name}. Skipping.")
            except Exception as e:
                print(f"   [Error] Error processing {img_name}: {e}")

    print("---------------------------------")
    print("Dataset loaded successfully")
    print(f"Total students: {len(set(known_names))}")
    print(f"Total encodings: {len(known_encodings)}")
    print("---------------------------------")
    
    return known_encodings, known_names

def mark_attendance(label):
    """
    Sends a POST request to the API to mark attendance.
    """
    try:
        parts = label.split("_")
        if len(parts) >= 2:
            student_name = parts[0]
            student_id = parts[1]
        else:
            student_name = label
            student_id = "UNKNOWN"
            
        print(f"Marking attendance for: {student_name} ({student_id})")
 
        response = requests.post(
            API_URL,
            json={
                "name": student_name,
                "student_id": student_id
            },
            headers={"Content-Type": "application/json"},
            timeout=5
        )
        
        if response.status_code in [200, 201]:
            print(f"Attendance marked: {student_name}")
        else:
            print(f"API Error ({response.status_code}): {student_name}")
    except requests.exceptions.ConnectionError:
        print(f"Server Offline: Could not connect to {API_URL}.")
    except Exception as e:
        print(f"Error calling API for {label}: {e}")

# --- Initialize ---
known_encodings, known_names = load_dataset(DATASET_PATH)
marked_students = set()

# Start Camera
cap = cv2.VideoCapture(0)

if not cap.isOpened():
    print("Error: Could not open webcam.")
    exit()

print("\nStarting real-time attendance system. Press 'q' to exit.")
start_time = time.time()

while True:
    ret, frame = cap.read()
    if not ret:
        break

    # Requirement 3: Recognition for live frame
    # Convert BGR (OpenCV) to RGB (face_recognition)
    if frame is None: continue
    rgb_frame = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
    
    # Ensure 8-bit depth and contiguous memory for dlib compatibility
    rgb_frame = np.ascontiguousarray(rgb_frame.astype('uint8'))
    
    # Detect face locations and encodings in the frame
    face_locations = face_recognition.face_locations(rgb_frame)
    face_encodings = face_recognition.face_encodings(rgb_frame, face_locations)

    attendance_to_mark = None
    
    for (top, right, bottom, left), face_encoding in zip(face_locations, face_encodings):
        name = "Unknown"
        confidence = 0
        color = (0, 0, 255) # Default Red for Unknown
        
        if known_encodings:
            # Requirement 4: Matching logic using compare_faces and face_distance
            matches = face_recognition.compare_faces(known_encodings, face_encoding)
            distances = face_recognition.face_distance(known_encodings, face_encoding)
            
            best_match_index = np.argmin(distances)
            min_distance = distances[best_match_index]
            
            # Requirement 5: Confidence calculation (1 - distance) * 100
            confidence = max(0, (1 - min_distance) * 100)
            
            print(f"Match check: {known_names[best_match_index]} | Dist: {min_distance:.4f} | Conf: {confidence:.1f}%")

            if matches[best_match_index]:
                # Requirement 6: Only mark attendance if confidence >= 60
                if confidence >= 60:
                    name = known_names[best_match_index]
                    color = (0, 255, 0) # Green for valid match
                    
                    if name not in marked_students:
                        attendance_to_mark = name
            
        # Draw UI
        cv2.rectangle(frame, (left, top), (right, bottom), color, 2)
        display_label = f"{name.split('_')[0]} ({confidence:.1f}%)" if name != "Unknown" else f"Unknown ({confidence:.1f}%)"
        cv2.putText(frame, display_label, (left, top - 10), cv2.FONT_HERSHEY_SIMPLEX, 0.6, color, 2)

    # Status Scanning Text
    elapsed = time.time() - start_time
    if not attendance_to_mark:
        cv2.putText(frame, "Scanning faces...", (20, 30), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (255, 255, 255), 2)

    cv2.imshow("Smart Attendance System", frame)

    # Process Attendance Marking
    if attendance_to_mark and elapsed >= 5: # Small wait for better UX
        print(f"\n[SUCCESS] Recognized: {attendance_to_mark} ({confidence:.1f}%)")
        mark_attendance(attendance_to_mark)
        
        # Visual confirmation on the camera feed
        cv2.putText(frame, "ATTENDANCE MARKED!", (left, top - 40), cv2.FONT_HERSHEY_SIMPLEX, 0.8, (0, 255, 0), 2)
        cv2.imshow("Smart Attendance System", frame)
        
        print("\nAttendance captured successfully. Closing system in 2 seconds...")
        cv2.waitKey(2000) # Show the "Marked" text for 2 seconds
        break # EXIT the loop and close the camera

    if cv2.waitKey(1) & 0xFF == ord('q'):
        break

cap.release()
cv2.destroyAllWindows()
