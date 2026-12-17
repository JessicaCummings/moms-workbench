// ===============================================================
//  MOM'S WORKBENCH: THE ONLY FILE YOU EDIT EACH WEEK
//  To add something new: copy one block { ... }, paste it at the
//  TOP of the list, change the words, save, then commit and push.
//
//  date   : "YYYY-MM-DD"  (newest shows first automatically)
//  tab    : "crafts" (Craft Mode) or "life" (Life Mode)
//  kind   : "tool" (our own tools), "download", "website", or "lesson"
//  title  : big name she sees
//  about  : one plain sentence: what it does for HER
//  link   : where the button goes (a web address, or a folder like "converter/")
//           leave it "" to show the tile as "Coming soon"
//  video  : (optional) a YouTube video id, the part after "watch?v="
//  image  : (optional) picture on the tile, a file in the images/ folder,
//           like "images/fonts.svg" (a .png or .jpg works too)
//  demo   : (optional) a moving picture shown when this is the big "New" tile
// ===============================================================
const DROPS = [
  {
    date: "2026-12-25",
    kind: "tool",
    title: "Picture Changer",
    about: "Turn any picture into PNG or JPG, and take away the white background so it is ready for your Cricut.",
    link: "converter/",
    image: "images/picture-changer.svg",
    demo: "images/picture-changer-demo.svg",
    tab: "crafts"
  },
  {
    date: "2026-12-25",
    kind: "website",
    title: "Font Finder",
    about: "Saw words you love on a sign or a shirt? Upload a photo of them and it tells you the name of the font. Free.",
    link: "https://www.myfonts.com/pages/whatthefont",
    image: "images/font-finder.svg",
    tab: "crafts"
  },
  {
    date: "2026-12-25",
    kind: "tool",
    title: "PhotoCraft",
    about: "Your photo editor for fixing and decorating pictures, right here on your Workbench.",
    link: "",
    image: "images/photo-editor.svg",
    tab: "crafts"
  },
  {
    date: "2026-12-25",
    kind: "website",
    title: "Free fonts: Google Fonts",
    about: "Type your words at the top and see them in hundreds of free fonts. Every font here is free to use on crafts you sell.",
    link: "https://fonts.google.com/",
    image: "images/fonts.svg",
    tab: "crafts"
  }

  ,{
    date: "2026-12-25",
    kind: "lesson",
    title: "Flipp: sales on your list",
    about: "A free phone app. Type what you need and it shows which stores have it on sale this week.",
    link: "lessons/flipp/",
    image: "images/flipp.svg",
    tab: "life"
  }

  // EXAMPLE OF A LESSON (remove the two slashes on each line to use it):
  // ,{
  //   date: "2027-01-08",
  //   tab: "life",
  //   kind: "lesson",
  //   title: "Keep all your passwords in one safe place",
  //   about: "Bitwarden is a free password keeper. Watch the video, then click the button to get it.",
  //   link: "https://bitwarden.com/download/",
  //   video: "PUT_VIDEO_ID_HERE"
  // }
];
