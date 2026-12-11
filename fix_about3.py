#!/usr/bin/env python3

with open('src/app/(public)/(pages)/about/page.tsx', 'r') as f:
    content = f.read()

# The exact string from the file (with single quotes inside)
old = 'bg-[url(\'data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23f59e0b" fill-opacity="0.03"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2v-4h4v-2h-4z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\')" opacity="50"'

new = 'bg-[url(\'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj4KPGcgZmlsbD0iI2Y1OWUwYiIgZmlsbC1vcGFjaXR5PSIwLjAzIj4KPHBhdGggZD0iTTM2IDM0di00aC0ydjRoLTQgdjRoLTR2Mmg0djQ2aDI2LTRoLTR2LTRoLTR2LTR6em0wLTMwVjBoLTJ2NGgtNHYwYWMwZDQ2LTQyeiIgLz4KPC9nPjwvZz4KPC9zdm4%3D\')" opacity="50"'

if old in content:
    content = content.replace(old, new)
    with open('src/app/(public)/(pages)/about/page.tsx', 'w') as f:
        f.write(content)
    print('About page: Fixed SVG')
else:
    print('About page: Old string not found')
    # Debug: show what we're looking for
    idx = content.find('bg-[url(')
    if idx >= 0:
        print('Actual content at that position:')
        print(content[idx:idx+200])

print('Done')