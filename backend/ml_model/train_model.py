import cv2
import os
import numpy as np
import pickle
import face_recognition

# --- Configuration ---
SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
DATASET_PATH = os.path.join(SCRIPT_DIR, "..", "dataset")

def train_system():
    """
    Reads the dataset, extracts face embeddings, and saves them for recognition.
    """
    known_encodings = []
    known_names = []

    if not os.path.exists(DATASET_PATH):
        print(f"❌ Error: Dataset path '{DATASET_PATH}' not found.")
        return

    print("Starting Dataset Training (Face Embeddings)...")
    print(f"Dataset path: {DATASET_PATH}")
    
    students_detected = 0

    for person_name in os.listdir(DATASET_PATH):
        person_folder = os.path.join(DATASET_PATH, person_name)
        
        if not os.path.isdir(person_folder):
            continue

        if "_" not in person_name:
            print(f"Warning: Skipping invalid folder format: {person_name}")
            continue

        images_in_folder = os.listdir(person_folder)
        print(f"\nProcessing: {person_name} ({len(images_in_folder)} images)")

        faces_count = 0
        for img_name in images_in_folder:
            img_path = os.path.join(person_folder, img_name)
            
            try:
                # Load image
                image = cv2.imread(img_path)
                if image is None: continue
                
                # Convert to RGB
                rgb_img = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
                
                # Extract embeddings
                encodings = face_recognition.face_encodings(rgb_img)
                
                if encodings:
                    known_encodings.append(encodings[0])
                    known_names.append(person_name)
                    faces_count += 1
                    print(f"   [OK] {img_name}")
                else:
                    print(f"   [Warning] No face found in {img_name}")
            except Exception as e:
                print(f"   [Error] {img_name}: {e}")

        if faces_count > 0:
            students_detected += 1

    print("\n" + "="*40)
    print("Training Complete")
    print(f"Students detected: {students_detected}")
    print(f"Total encodings: {len(known_encodings)}")
    
    # Save processed data
    data = {
        "encodings": known_encodings,
        "names": known_names
    }
    
    save_path = os.path.join(SCRIPT_DIR, "encodings.pkl")
    with open(save_path, "wb") as f:
        pickle.dump(data, f)
        
    print(f"Encodings saved to: {save_path}")
    print("="*40)

if __name__ == "__main__":
    train_system()