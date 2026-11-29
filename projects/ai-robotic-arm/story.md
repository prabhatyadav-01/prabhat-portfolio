# AI-Based Robotic Arm
November 2026 · Robotics
A voice-controlled Arduino arm that finds coloured boxes with a webcam and sorts them with a six-servo gripper mechanism.

## Overview
For our ECE131 hardware project at Lovely Professional University, we built a 3D-printed arm that responds to spoken sorting instructions. A visitor can ask it to move the green box to the left tray while a fixed webcam keeps track of the boxes on the table.

## How it works
OpenCV identifies red, green and blue boxes and classifies their positions as left, centre or right. On the laptop, the voice interface uses Google Gemini to interpret the requested colour and destination.
Python sends movement commands over USB using pySerial. An Arduino Uno drives six servos to position the gripper, pick up the chosen box, release it at the destination and return home. An external 5 V supply powers the servos, with a shared ground connection to the Uno.
During testing, better lighting helped the camera distinguish colours. Moving the servos at a moderate speed helped keep boxes in the gripper. When asked for a yellow box that was absent, the system gave a spoken response.
![Workflow diagram from the hardware report](workflow.webp)

## Gallery
The S.A.M. dashboard in simulation mode shows the six joint controls alongside the vision stream and colour-tracking panel.
![S.A.M. control dashboard in simulation mode with sliders for the base, shoulder, elbow, wrist and gripper](sam-dashboard.webp)

## Demo
![Recorded demonstration of the colour-sorting robotic arm](demo.mp4)

## Report
The ECE131 report documents the assembly, power connections, sorting tests and control code.
[Download the hardware report (.doc)](report.doc)
[Open the project folder on Google Drive](https://drive.google.com/drive/folders/15oqQeYTpV66CH50mfeN2MhnfbkPBPc_T?usp=sharing)

## Presentation
[View the project presentation on Canva](https://canva.link/zznyesqffqy9yot)

## Team
Padala Varun Kumar Reddy
Prabal Yadav
Prabhat Yadav
