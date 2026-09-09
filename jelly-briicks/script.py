import urllib.request
import re

url = 'https://code.highcharts.com/mapdata/countries/in/custom/in-all-disputed.svg'
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
svg = urllib.request.urlopen(req).read().decode('utf-8')

# Ensure it scales properly by replacing width/height with viewBox
svg = re.sub(r'height="[^"]*" width="[^"]*"', 'viewBox="0 0 700 700"', svg)

# Strip out fill colors and set them to white
svg = re.sub(r'fill="[^"]*"', 'fill="#ffffff"', svg)

# Strip out stroke colors and set them to white
svg = re.sub(r'stroke="[^"]*"', 'stroke="#ffffff"', svg)

with open('public/assets/india_map.svg', 'w', encoding='utf-8') as f:
    f.write(svg)
