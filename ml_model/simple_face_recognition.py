import cv2
import os
import numpy as np
import requests

dataset_path = "dataset"

known_faces = []
known_names = []

# Load dataset
for person_name in os.listdir(dataset_path):
    person_folder = os.path.join(dataset_path, person_name)

    for img_name in os.listdir(person_folder):
        img_path = os.path.join(person_folder, img_name)
        img = cv2.imread(img_path, cv2.IMREAD_GRAYSCALE)

        if img is None:
            continue

        img = cv2.resize(img, (100, 100))
        known_faces.append(img.flatten())
        known_names.append(person_name)

known_faces = np.array(known_faces)

cap = cv2.VideoCapture(0)
marked = set()

while True:
    ret, frame = cap.read()
    if not ret:
        break

    gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
    face = cv2.resize(gray, (100, 100)).flatten()

    if len(known_faces) > 0:
        distances = np.linalg.norm(known_faces - face, axis=1)
        min_dist = np.min(distances)
        index = np.argmin(distances)

        if min_dist < 3000:
            name = known_names[index]

            cv2.putText(frame, name, (50, 50),
                        cv2.FONT_HERSHEY_SIMPLEX, 1, (0,255,0), 2)

            if name not in marked:
                print(f"{name} marked present")

                requests.post(
                    "http://127.0.0.1:5000/api/mark-attendance",
                    json={"name": name}
                )

                marked.add(name)

    cv2.imshow("Attendance System", frame)

    if cv2.waitKey(1) & 0xFF == ord('q'):
        break

cap.release()
cv2.destroyAllWindows()