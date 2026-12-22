# Accessibility Audit: IRCTC Train Search

- Page: https://www.irctc.co.in/nget/train-search
- Date: 21 December 2026
- Tools: Lighthouse (Desktop) and keyboard-only navigation
- Lighthouse accessibility score: 77/100
- Note: Lighthouse warned that stored data may affect the run.

| # | Issue | Where | Fix | Priority |
|---|-------|-------|-----|----------|
| 1 | ARIA attributes do not match roles | From, To | Use attributes allowed for the role | High |
| 2 | ARIA attributes have invalid values | From, To | Use valid values | High |
| 3 | Buttons, links and menu items have no accessible names | Dropdown arrows (Class, Quota, Concession) | Add a descriptive label | High |
| 4 | Low colour contrast | Search button | Increase contrast | Medium |
| 5 | Links have no discernible name | Notification bell | Add aria-label="Notifications" | Medium |
| 6 | No main landmark | Whole page | Wrap content in a main element | Medium |
| 7 | Tab does not move past the field | From | Let focus move to the next field | High |

## Who is affected

- Screen reader users: issues 1, 2, 3, 5 and 6
- Keyboard users: issue 7
- Low vision users: issue 4

## Evidence



![Issue 1](screenshots/issue-1.png)




![Issue 2](screenshots/issue-2.png)




![Issue 3](screenshots/issue-3.png)




![Issue 4](screenshots/issue-4.png)




![Issue 5](screenshots/issue-5.png)




![Issue 6](screenshots/issue-6.png)




![Issue 7](screenshots/issue-7.png)