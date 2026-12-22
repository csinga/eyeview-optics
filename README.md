# EyeView · Ocular anatomy and light

My [48-second anatomy tour](EyeView-Anatomy-Tour.mp4) presents the eye in cross section, from the cornea to the optic nerve. I paired the original silent film with chapter controls and an interactive optics lab.

## Try it

Download the repository and open `index.html` in a browser. Keep the MP4 and JavaScript beside the HTML. Select Retina to jump to the photoreceptor sequence. Below the video, move the focus slider and watch the spot on the screen narrow.

The ideal lens is at horizontal coordinate zero. A ray enters at height h. At screen distance d its height is h × (1 − d/f), where f is the focal length. Two rays entering at ±4 meet when f equals the screen distance of 18. The model ignores aberrations and represents neither a clinical examination nor an individual eye.

## Check the geometry

Run `node test.cjs` using Node.js 20 or newer. It checks the aligned, near and far cases, spot width and invalid focal lengths. The video is a rendered asset. The accompanying optics code is in [optics.js](optics.js).

Author · Cedric Singa
