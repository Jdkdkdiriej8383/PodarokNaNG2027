import os, sys
out_path = os.path.abspath('graphify-out/.graphify_root')
root = r'D:\My projects\PodarokNaNG2027'
os.chdir(root)
open(out_path, 'w', encoding='utf-8').write(os.getcwd())
print('Root saved:', os.getcwd())
