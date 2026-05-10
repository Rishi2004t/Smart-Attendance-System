from deepface import DeepFace
import cv2
import requests
import os

# dataset folder path
dataset_path = "dataset"

cap = cv2.VideoCapture(0)

marked = set()

while True:
    ret, frame = cap.read()
    if not ret:
        break

    try:
        result = DeepFace.find(frame, db_path=dataset_path, enforce_detection=False)

        if len(result) > 0:
            name = os.path.basename(os.path.dirname(result[0].iloc[0]['identity']))

            cv2.putText(frame, name, (50, 50), cv2.FONT_HERSHEY_SIMPLEX, 1, (0,255,0), 2)

            if name not in marked:
                print(f"{name} marked present")

                # API call
                requests.post("http://127.0.0.1:5000/api/mark-attendance", json={"name": name})

                marked.add(name)

    except Exception as e:
        pass

    cv2.imshow("Face Recognition", frame)

    if cv2.waitKey(1) & 0xFF == ord('q'):
        break

cap.release()
cv2.destroyAllWindows()