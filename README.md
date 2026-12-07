# Wallpaper Rotator

An Android app that rotates your wallpaper through your own photos and crops each one intelligently. Instead of blindly center-cropping a wide photo onto a tall phone screen, it runs on-device pose detection to find the person in the shot and frames them properly.

![App screens](docs/screens.png)

## The problem

Most photos are shot in landscape or 4:3, and phone screens are around 20:9. A center crop keeps only the middle slice of the image, so anyone standing off to the side gets cut in half or disappears entirely.

![Center crop vs pose-aware crop](docs/autocrop.png)

## How auto-crop works

Each imported photo goes through Google ML Kit's pose detector, entirely on the device. The crop engine then sorts the photo into one of three cases:

- **Face.** The nose and both eyes are visible but the legs aren't, so the crop centers on the head and shoulders.
- **Full body.** Knees or ankles are in frame well below the face, so the crop fits the whole figure from head to feet.
- **Landscape.** No person is found, so the photo falls back to a balanced center crop.

The chosen box is then expanded to the exact aspect ratio of the device's screen and clamped to the image bounds. Every crop can be adjusted by hand in the crop editor.

## Rotation

WorkManager schedules wallpaper changes on presets from every 15 minutes to weekly, or any custom interval. A boot receiver restores the schedule after a restart, and an optional unlock trigger swaps the wallpaper every time the screen is unlocked. Wallpapers can be applied to the home screen, the lock screen or both.

## Stack

Kotlin, Jetpack Compose, Material 3 with dynamic color, ML Kit Pose Detection, Room, DataStore, WorkManager, Coil, Navigation Compose

> Screens are design renders that use illustrated stand-in photos, so no personal photos appear here. Sources are in `docs/render/`.
