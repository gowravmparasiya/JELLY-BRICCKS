
import re
def get_center(state_name):
    with open('public/assets/india_map.svg', 'r', encoding='utf-8') as f:
        content = f.read()
    idx = content.find('<name>' + state_name + '</name>')
    if idx == -1: return None
    block = content[:idx]
    path_start = block.rfind('<path')
    path_tag = block[path_start:block.find('>', path_start)+1]
    d_match = re.search(r'd="?([^"]+)"?', path_tag)
    if not d_match: return None
    nums = [float(x) for x in re.findall(r'-?\d+\.\d+', d_match.group(1))]
    if not nums: return None
    xs, ys = nums[0::2], nums[1::2]
    return min(xs), max(xs), min(ys), max(ys)
print('Gujarat:', get_center('Gujarat'))
print('Karnataka:', get_center('Karnataka'))
print('Andhra Pradesh:', get_center('Andhra Pradesh'))

