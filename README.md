# Yang Chao’s academic website

This repository contains the personal academic website of Yang Chao, assistant professor at California State University, Chico. [Visit dryangchao.com](https://dryangchao.com/).

## Editing the site

- Edit the homepage, Research & Outreach, and People pages in `_pages/`.
- Update individual papers in `_publications/` and individual courses in `_teaching/`.
- Edit the main navigation in `_data/navigation.yml` and site-wide settings in `_config.yml`.

## Previewing locally

With Ruby and Bundler installed, run these commands from the repository root.

```sh
bundle install
bundle exec jekyll serve
```

Open [the local preview](http://localhost:4000/) to check the site before committing.

## Deployment

GitHub Pages builds the `master` branch. Check the [Pages deployment workflow](https://github.com/cycynyny/cycynyny.github.io/actions) after pushing changes.

Built with [Jekyll](https://jekyllrb.com/) and the [AcademicPages](https://github.com/academicpages/academicpages.github.io) theme.
