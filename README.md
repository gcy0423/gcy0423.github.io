# Changyu Gu · 顾昌宇

Academic homepage at Beijing Institute of Technology. Open `index.html` in a browser for a local preview. No build step is required.

## Editing

- Edit the biography and profile links in `index.html`. Education and research interests are part of About Me.
- Add news at the top of `ul.news`. Link each paper name to the matching publication ID, such as `#fasa`.
- For both journal and conference announcements, use `Our paper [paper] was accepted to [venue].` Keep the year in the news date and omit it from the venue name.
- Under Academic Service, add one list item per journal or conference. For repeat conference reviews, append the year to the same item.
- Each paper uses a `li.pub-row` element with a unique ID, a figure, a list of authors, links and an embedded BibTeX entry. Place new figures in `assets/img/`.
- The profile image is `assets/img/touxiang.jpg`. The browser tab uses `assets/img/aircraft.svg`.
- The Chinese name uses DengXian Regular (400) when installed. A three-character subset of [Noto Sans SC](https://fonts.google.com/noto/specimen/Noto+Sans+SC) provides a fallback on other devices. Its license is in `assets/licenses/Noto-Sans-SC-OFL.txt`.
- Layout and color settings are in `assets/css/style.css`. The figure viewer and citation controls are in `assets/js/home.js`.

For GitHub Pages, keep `index.html`, `.nojekyll` and `assets/` together in the publishing root.

## Credits

The layout adapts the static HTML version of [Minimal Light](https://github.com/yaoyao-liu/minimal-light/tree/3786d5d480d2cfb1e384ae83bf43752998d78f80/html_source_file) by Yaoyao Liu. The project uses [Crimson Pro](https://github.com/google/fonts/tree/main/ofl/crimsonpro) from Fontsource and profile icons from [Simple Icons](https://github.com/simple-icons/simple-icons). Their licenses are included in `assets/licenses/`.

The figures come from the original [FAA](https://github.com/gcy0423/Fourier-Angle-Alignment) and [FASA](https://github.com/gcy0423/FASA) repositories.
