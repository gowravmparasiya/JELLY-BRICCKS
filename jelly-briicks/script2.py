import re
def get_center(state):
    with open('public/assets/india_map.svg', 'r', encoding='utf-8') as f:
        svg = f.read()
    match = re.search(r'<path[^>]*id=""' + state + '""[^>]*d=""([^""]*)""', svg)
    if not match: return None
    nums = [float(x) for x in re.findall(r'-?\d+\.\d+', match.group(1))]
    return sum(nums[0::2])/len(nums[0::2]), sum(nums[1::2])/len(nums[1::2])

print('Gujarat:', get_center('Gujarat'))
print('Andhra Pradesh:', get_center('Andhra Pradesh'))
print('Karnataka:', get_center('Karnataka'))
