# Media

Name a file exactly like this and it replaces its placeholder. Any of mp4, webm, mov, jpg, png or webp works, but use mp4 (H.264) for video so every browser plays it.

| File name | What it is | Shape |
| --- | --- | --- |
| `timeline-scout` | 6 to 8 second screen recording | iPhone screen, portrait |
| `timeline-stride` | 6 to 8 second screen recording | iPhone screen, portrait |
| `timeline-halvsy` | 6 to 8 second screen recording | iPhone screen, portrait |
| `timeline-scenerio` | 6 to 8 seconds of an edit | 4:3 or 16:9 |
| `scout-trailer` | 20 to 30 second trailer, sound is fine | 16:9 |
| `stride-screens` | Three app screens in one image | 16:9 |
| `halvsy-screens` | Three app screens in one image | 16:9 |
| `beaver-screens` | Three app screens in one image | 16:9 |
| `scenerio-clip` | Scenerio cutting real footage | about 5:3 |
| `about-photo` | You, ideally behind a camera | 4:5 portrait |

## Carousels

Every spot in Selected work can hold more than one file. Add a number to the name, starting at 2:

    scout-trailer.mp4
    scout-trailer-2.jpg
    scout-trailer-3.png

They show in number order, and photos and video can be mixed. Tall phone screenshots are shown whole. To add text under a slide, use `captions` in `src/content.js`.

## File sizes

Keep timeline clips under about 2 MB and the trailer under about 10 MB. To shrink one:

    ffmpeg -i input.mov -vf "scale=-2:1080" -c:v libx264 -crf 26 -pix_fmt yuv420p -movflags +faststart -an output.mp4

Take out `-an` for the trailer if you want to keep its sound.
