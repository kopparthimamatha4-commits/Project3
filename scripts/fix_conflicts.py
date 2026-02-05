
import os
import re

def fix_file(filepath):
    try:
        with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
            lines = f.readlines()
    except Exception as e:
        print(f"Error reading {filepath}: {e}")
        return

    new_lines = []
    state = 'normal' # normal, in_head, in_theirs
    modified = False

    for line in lines:
        if line.startswith('<<<<<<< HEAD'):
            state = 'in_head'
            modified = True
            continue
        
        if line.startswith('=======') and state == 'in_head':
            state = 'in_theirs'
            continue
            
        if line.startswith('>>>>>>>'):
            if state == 'in_theirs' or state == 'in_head':
                state = 'normal'
                continue
        
        if state == 'normal':
            new_lines.append(line)
        elif state == 'in_head':
            new_lines.append(line)
        # in_theirs: skip

    if modified:
        try:
            with open(filepath, 'w', encoding='utf-8') as f:
                f.writelines(new_lines)
            print(f"Fixed conflicts in: {filepath}")
        except Exception as e:
            print(f"Error writing {filepath}: {e}")

def main():
    root_dir = os.getcwd()
    for dirpath, dirnames, filenames in os.walk(root_dir):
        # Skip node_modules and .git
        if 'node_modules' in dirnames:
            dirnames.remove('node_modules')
        if '.git' in dirnames:
            dirnames.remove('.git')
            
        for filename in filenames:
            filepath = os.path.join(dirpath, filename)
            # Only process text files (heuristic)
            if filename.endswith(('.ts', '.tsx', '.js', '.json', '.md', '.html', '.css', '.scss')):
                fix_file(filepath)

if __name__ == '__main__':
    main()
