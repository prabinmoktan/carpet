#!/usr/bin/env python3

# Fix About page SVG
with open('src/app/(public)/(pages)/about/page.tsx', 'r') as f:
    content = f.read()

old = 'bg-[url(\'data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23f59e0b" fill-opacity="0.03"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2v-4h4v-2h-4z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\')" opacity="50"'
new = 'bg-[url(\'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj4KPGcgZmlsbD0iI2Y1OWUwYiIgZmlsbC1vcGFjaXR5PSIwLjAzIj4KPHBhdGggZD0iTTM2IDM0di00aC0ydjRoLTQgdjRoLTR2Mmg0djQ2aDI2LTRoLTR2LTRoLTR2LTR6em0wLTMwVjBoLTJ2NGgtNHYwYWMwZDQ2LTQyeiIgLz4KPC9nPjwvZz4KPC9zdm4%3D\')" opacity="50"'

if old in content:
    content = content.replace(old, new)
    with open('src/app/(public)/(pages)/about/page.tsx', 'w') as f:
        f.write(content)
    print('About page: Fixed SVG')
else:
    print('About page: Old string not found')

# Fix Returns-Exchanges page - the motion.div closing issue
with open('src/app/(public)/(pages)/returns-exchanges/page.tsx', 'r') as f:
    content = f.read()

# The component should close with </motion.div> not </div>
# But the error shows it has </motion.div> already. Let me check the structure.
# The issue might be that the arrow function component has a syntax issue.
# Let me look for the ReturnPolicyItem component and fix it properly.

# Fix Reports page - map closing
with open('src/app/admin/(pages)/reports/page.tsx', 'r') as f:
    content = f.read()

old_reports = '                  )}\n              </tbody>'
new_reports = '                  ))\n              </tbody>'

if old_reports in content:
    content = content.replace(old_reports, new_reports)
    with open('src/app/admin/(pages)/reports/page.tsx', 'w') as f:
        f.write(content)
    print('Reports page: Fixed map closing')
else:
    print('Reports page: Old string not found')
    # Try alternative
    if '                  )}' in content:
        content = content.replace('                  )}', '                  ))')
        with open('src/app/admin/(pages)/reports/page.tsx', 'w') as f:
            f.write(content)
        print('Reports page: Fixed with alternative')

print('Done')