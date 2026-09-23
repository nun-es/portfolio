"""Render a periodic vortex loop from the original MP4's own pixels.

Requires numpy, opencv-python-headless and imageio-ffmpeg.
Run from any directory with: python scripts/render-vortex.py
The original reference is kept untouched.
"""

from pathlib import Path
import subprocess

import cv2
import imageio_ffmpeg
import numpy as np


ROOT = Path(__file__).resolve().parents[1]
REFERENCE = ROOT / "assets/video/hero-motion.mp4"
OUTPUT = ROOT / "assets/video/hero-vortex-loop.mp4"
POSTER = ROOT / "assets/images/hero-vortex-poster.webp"
FPS = 30
SECONDS = 18
FRAMES = FPS * SECONDS


def smoothstep(start, end, value):
    amount = np.clip((value - start) / (end - start), 0, 1)
    return amount * amount * (3 - 2 * amount)


def prepare():
    video = cv2.VideoCapture(str(REFERENCE))
    video.set(cv2.CAP_PROP_POS_MSEC, 3000)
    ok, source = video.read()
    video.release()
    if not ok or source.shape[:2] != (720, 1280):
        raise ValueError("Expected the original 1280 × 720 hero-motion.mp4")

    # Retain the reference palette and grain; soften subpixel aliasing during rotation.
    source = cv2.GaussianBlur(source, (3, 3), 0.4)
    y, x = np.mgrid[:720, :1280].astype(np.float32)
    fields = []
    for cx, cy, rx, ry, tilt in [
        (385, 405, 280, 205, 0),
        (984, 389, 407, 224, -0.16),
    ]:
        cosine, sine = np.cos(tilt), np.sin(tilt)
        u = ((x - cx) * cosine + (y - cy) * sine) / rx
        v = (-(x - cx) * sine + (y - cy) * cosine) / ry
        if cx == 385:
            # The left disk is asymmetric: preserve its long left side and narrow neck.
            u = (280 - np.sqrt(np.maximum(280**2 - 400 * (x - cx), 1))) / 200
        radius = np.sqrt(u * u + v * v)
        angle = np.arctan2(v, u)
        # Keep the dark cores fixed and feather into the original outer composition.
        mask = smoothstep(0.10, 0.26, radius) * (1 - smoothstep(0.8, 1.1, radius))
        if cx == 385:
            mask *= 1 - smoothstep(550, 580, x)
        fields.append((cx, cy, rx, ry, cosine, sine, radius, angle, mask[..., None]))
    return source, fields


def render(source, fields, fraction):
    result = source.astype(np.float32)
    phase = 2 * np.pi * fraction
    for cx, cy, rx, ry, cosine, sine, radius, angle, alpha in fields:
        # A full revolution plus small periodic shear and radial distortion.
        # Every term repeats at 2π, including its velocity across the loop boundary.
        theta = angle - phase + 0.10 * np.sin(phase + 5 * radius)
        distance = radius * (1 + 0.012 * np.sin(phase + 2 * angle - 5 * radius))
        u = rx * distance * np.cos(theta)
        v = ry * distance * np.sin(theta)
        if cx == 385:
            u -= 100 * (distance * np.cos(theta)) ** 2
        map_x = (cx + u * cosine - v * sine).astype(np.float32)
        map_y = (cy + u * sine + v * cosine).astype(np.float32)
        texture = cv2.remap(
            source, map_x, map_y, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT_101
        )
        result = result * (1 - alpha) + texture.astype(np.float32) * alpha
    return np.clip(result, 0, 255).astype(np.uint8)


def main():
    source, fields = prepare()
    first = render(source, fields, 0)
    endpoint = render(source, fields, 1)
    error = np.abs(first.astype(np.int16) - endpoint.astype(np.int16)).max()
    if error > 1:
        raise ValueError(f"Loop endpoint mismatch: {error}")
    print(f"Loop endpoint difference: {error}/255", flush=True)

    temporary = OUTPUT.with_suffix(".rendering.mp4")
    encoder = subprocess.Popen(
        [
            imageio_ffmpeg.get_ffmpeg_exe(), "-y", "-loglevel", "error",
            "-f", "rawvideo", "-pixel_format", "bgr24", "-video_size", "1280x720",
            "-framerate", str(FPS), "-i", "pipe:0", "-an",
            "-c:v", "libx264", "-preset", "slow", "-crf", "17",
            "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-threads", "4",
            str(temporary),
        ],
        stdin=subprocess.PIPE,
    )
    try:
        for index in range(FRAMES):
            # Do not duplicate the endpoint: last -> first is one regular frame step.
            encoder.stdin.write(render(source, fields, index / FRAMES).tobytes())
            if index % 90 == 0:
                print(f"Rendering {index}/{FRAMES}", flush=True)
        encoder.stdin.close()
        if encoder.wait() != 0:
            raise RuntimeError("Video encoding failed")
        temporary.replace(OUTPUT)
        if not cv2.imwrite(str(POSTER), first, [cv2.IMWRITE_WEBP_QUALITY, 95]):
            raise RuntimeError("Poster export failed")
    finally:
        if encoder.poll() is None:
            encoder.kill()
            encoder.wait()
        temporary.unlink(missing_ok=True)
    print(f"Exported {OUTPUT}: {SECONDS}s, {FPS}fps, 1280 × 720", flush=True)


if __name__ == "__main__":
    main()
