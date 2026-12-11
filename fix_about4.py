#!/usr/bin/env python3

with open('src/app/(public)/(pages)/about/page.tsx', 'r') as f:
    content = f.read()

# Find the exact position and replace
start = content.find('bg-[url(')
if start >= 0:
    # Find the end of this attribute
    end = content.find('" opacity="50"', start)
    if end >= 0:
        end += len('" opacity="50"')
        old = content[start:end]
        print('Found old string:')
        print(repr(old))
        
        new = 'bg-[url(\'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj4KPGcgZmlxsbD0iI2Y1OWUwYiIgZmlsbC1vcGFjaXR5PSIwLjAzIj4KPHBhdGggZD0iTTM2IDM0di00aC0ydjRoLTQgdjRoLTR2Mmg0djQ2aDI2LTRoLTR2LTRoLTR2LTR6em0wLTMwVjBoLTJ2NGgtNHYwYWMwZDQ2LTQyeiIgLz4KPC9nPjwvZz4KPC9zdm4%3D\')" opacity="50"'
        
        content = content[:start] + new + content[end:]
        with open('src/app/(public)/(pages)/about/page.tsx', 'w') as f:
            f.write(content)
        print('About page: Fixed SVG')
    else:
        print('Could not find end of SVG attribute')
else:
    print('Could not find bg-[url(')

print('Done')