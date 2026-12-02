/*
  YOUR VIDEO LIST
  ---------------
  To add a video:
    1. Upload the video file into the "assets" folder on GitHub.
       (Best: 720x1280, H.264, under 20 MB. GitHub's browser upload limit is 25 MB.)
    2. Open this file on GitHub (pencil icon) and add ONE new line inside the list below.
    3. Click "Commit changes". The site updates in a minute or two.

  Each line looks like this:
    ["Title", "Category", "assets/your-video.mp4"],

  Category must be one of: Podcast, Talking head, Event.
  A video can have two, e.g. "Podcast, Talking head". Any new category you
  type automatically gets its own button in the gallery.

  Optional 4th item: a small, lighter copy used for the little previews
  (keeps the page fast), e.g.
    ["Title", "Event", "assets/big.mp4", "assets/big-preview.mp4"],

  The FIRST 6 lines appear in the 3D carousel. Every line appears in the gallery.
  To feature a newer video in the carousel, move its line higher up the list.
  Keep the commas, the quote marks and the final "];" exactly as they are.
*/
window.VIDEOS = [
  ["Focus on Yourself", "Podcast", "assets/focus-on-yourself.mp4"],
  ["All You Have Is You", "Podcast", "assets/all-you-have-is-you.mp4"],
  ["Dana White", "Podcast, Talking head", "assets/dana-white.mp4"],
  ["Event highlight", "Event", "assets/event-highlight.mp4"],
  ["Talking head", "Talking head", "assets/talking-head.mp4", "assets/talking-head-preview.mp4"],
  ["Dinner edit", "Event", "assets/dinner-edit.mp4", "assets/dinner-edit-preview.mp4"],
];
