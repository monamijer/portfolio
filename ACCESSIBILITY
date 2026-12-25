# Accessibility

Accessibility matters because this portfolio should be usable by as many people as possible, including people who navigate with a keyboard, use assistive technologies, have low vision, experience motion sensitivity, or read in a language other than English.

This statement explains the accessibility priorities of the portfolio, expectations for contributions, and how to report a barrier. It describes current project practices and intentions; it is not a claim that every page or user journey conforms to an accessibility standard.

## Priorities

The project aims to make its content and features perceivable, operable, understandable, and robust.

Current documented practices include:

- Semantic HTML to give page structure and meaning to browsers and assistive technologies.
- A skip link to help keyboard users bypass repeated navigation.
- Visible keyboard focus so users can identify the currently focused control.
- Moving focus to the main content when client-side navigation changes the page.
- Respecting the `prefers-reduced-motion` setting.
- Attention to WCAG 2.1 AA color contrast as a design target.
- Automated accessibility auditing with axe-core.
- Content in English, French, Swahili, Spanish, German, and Lingala, with English as the fallback language.

These practices are priorities, not a verified WCAG conformance claim. Automated tools can identify some problems, but cannot determine whether every interaction, translation, or page is usable with every assistive technology.

The project will prioritize barriers that prevent people from navigating, understanding content, or completing an essential task.

## Contributor expectations

Contributors should preserve existing accessibility behavior and consider accessibility whenever changing user-facing content, layout, navigation, or interaction.

Please:

- Use semantic HTML elements and meaningful heading order.
- Give links and buttons clear names that describe their purpose.
- Ensure interactive features can be used with a keyboard and have a visible focus state.
- Provide text alternatives for meaningful images; use empty alternative text for purely decorative images.
- Associate form controls with clear labels and provide understandable error messages.
- Maintain sufficient text and interface contrast.
- Avoid relying on color, sound, or motion alone to communicate information.
- Respect the user's reduced-motion preference.
- Keep translated content understandable and ensure language changes are communicated appropriately to assistive technologies.
- Do not introduce accessibility regressions while changing shared components or navigation.

For user-facing changes, contributors should run the checks available in the project, including the relevant build and lint commands and axe-core accessibility checks where applicable. Automated checks should be supplemented with manual keyboard testing. When practical, include the pages and interactions checked, the results, and any known limitations in the pull request description.

Do not claim that a change is accessible solely because an automated check reports no violations.

## Reporting accessibility issues

If something in the portfolio is difficult or impossible to use, please report it through the [GitHub issue tracker](https://github.com/monamijer/portfolio/issues).

A useful report may include:

- The page URL and the task you were trying to complete.
- What you expected to happen and what happened instead.
- The browser and operating system you used.
- The input method or assistive technology involved, if you wish to share it.
- Steps to reproduce the barrier.

Screenshots or recordings are optional. You do not need to disclose a disability or provide personal medical information to report an issue.

If you are unsure how to describe the problem, report it in your own words. The maintainer can ask for clarification when needed.

### Severity

The maintainer may assign or adjust severity during triage. Reporters do not need to choose a severity level.

- **Critical:** A major part of the portfolio is unavailable to a group of users, or an essential task has no practical workaround.
- **High:** A key task or important content is difficult or impossible to access, with only a limited workaround.
- **Moderate:** A barrier makes an interaction or part of the content harder to use, but the task can still be completed.
- **Low:** A minor usability issue or improvement that does not prevent task completion.

These descriptions are guidance for prioritization, not guaranteed response or fix deadlines.

### How we respond

The maintainer will review accessibility reports, may request additional details, and will use the information to assess impact and possible fixes.

The project is maintained on a best-effort basis. There is no guaranteed acknowledgement or resolution time. When possible, the maintainer will share progress in the issue, explain any available workaround, and invite the reporter to verify the fix.

Please keep follow-up discussion in the issue so that others facing the same barrier can benefit from the information.

## Ownership and maintenance

The repository maintainer is responsible for reviewing accessibility reports, considering accessibility in project changes, and keeping this statement reasonably accurate.

This document should be revisited when significant accessibility-related behavior or project maintenance arrangements change. If responsibility moves to another maintainer, ownership of accessibility reports and this document should move with it.

## Supported environments

The portfolio is a web application intended to work with modern browsers on desktop and mobile devices. It supports standard browser interaction, including keyboard navigation, and is designed to respect the operating system's reduced-motion preference.

The project documentation describes semantic HTML, keyboard focus behavior, and axe-core auditing. However, this statement does not record a complete compatibility matrix or formal testing across specific browser versions, devices, screen readers, or other assistive technologies.

If you encounter a problem in a particular environment, please include its name and version in your report when possible.

## Known limitations

The project has not documented a complete manual accessibility evaluation covering every route, language, browser, and assistive-technology combination.

Automated axe-core checks do not detect every barrier. In particular, they cannot fully assess whether page content is understandable, whether focus order makes sense in every situation, or whether all workflows are practical with assistive technology.

No claim is made here that all known barriers have been identified. If you find an issue, please report it using the process above. Any workaround should be documented in the relevant issue when one is available.

## Feedback and improvements

Suggestions for improving this statement or the project's accessibility practices are welcome through the [GitHub issue tracker](https://github.com/monamijer/portfolio/issues).

Please use the reporting process above for an active barrier affecting your ability to use the portfolio. Feedback is valuable even when you are not sure whether the problem is caused by the project.
