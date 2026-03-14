import csv
import os
from collections import defaultdict
import re

def analyze_performance():
    """
    Reads the performance.txt file and calculates the average execution time for various
    categories of generated and obfuscated JavaScript files.
    """
    script_dir = os.path.dirname(os.path.abspath(__file__))
    project_root = os.path.dirname(script_dir)
    perf_txt_path = os.path.join(project_root, 'results_0', 'performance.txt')

    if not os.path.exists(perf_txt_path):
        print(f"Error: The file was not found at {perf_txt_path}")
        return

    times_by_category = defaultdict(list)

    print(f"Reading data from {perf_txt_path}...")

    with open(perf_txt_path, mode='r') as infile:
        reader = csv.reader(infile)
        next(reader)  # Skip header row
        for row in reader:
            if not row or len(row) < 2:
                continue

            file_path, time_str = row[0], row[1]
            
            if not file_path or not time_str:
                continue

            try:
                # Handle potential malformed float values
                cleaned_time_str = re.split(r'\s+', time_str.strip())[0]
                time_seconds = float(cleaned_time_str)
                if 0 <= time_seconds <= 30:
                    category = get_file_category(file_path)
                    if category:
                        times_by_category[category].append(time_seconds)
            except (ValueError, TypeError):
                print(f"Warning: Could not parse time for row: {row}")
                continue

    print("\n--- Average Execution Times ---")
    if not times_by_category:
        print("No data to analyze. The performance file might be empty or incorrectly formatted.")
        return

    avg_times = {}
    for category, times in times_by_category.items():
        count = len(times)
        avg_time = sum(times) / count if count > 0 else 0
        avg_times[category] = {'avg': avg_time, 'count': count}

    baseline_avg = avg_times.get('Enhanced Program', {}).get('avg', 0)
    if baseline_avg == 0:
        print("Warning: Could not find 'Enhanced Program' baseline average to calculate deltas.")

    sort_order = [
        'Original Sketch', 'Filled Program', 'Enhanced Program',
        'Enhanced - Obfuscated Default', 'Enhanced - Obfuscated Low',
        'Enhanced - Obfuscated Medium', 'Enhanced - Obfuscated High',
        'Enhanced - Confused Low', 'Enhanced - Confused Medium',
        'Enhanced - Confused High'
    ]
    
    sorted_categories = sorted(avg_times.keys(), key=lambda x: sort_order.index(x) if x in sort_order else len(sort_order))

    for category in sorted_categories:
        stats = avg_times[category]
        avg_time = stats['avg']
        count = stats['count']
        
        output = f"{category:<35} | Avg Time: {avg_time:.4f}s ({count} files)"

        if 'Enhanced -' in category and baseline_avg > 0:
            delta = ((avg_time - baseline_avg) / baseline_avg) * 100
            delta_str = f"+{delta:,.2f}%" if delta > 0 else f"{delta:,.2f}%"
            output += f" | Delta: {delta_str}"
        
        print(output)

def get_file_category(file_path):
    """
    Determines the category of a file based on its name.
    The order of checks is important to ensure the most specific match is found first.
    """
    # Obfuscated Variants
    if 'obfuscated_high.js' in file_path:
        return 'Enhanced - Obfuscated High'
    if 'obfuscated_medium.js' in file_path:
        return 'Enhanced - Obfuscated Medium'
    if 'obfuscated_low.js' in file_path:
        return 'Enhanced - Obfuscated Low'
    if 'obfuscated_default.js' in file_path:
        return 'Enhanced - Obfuscated Default'
    
    # Confused Variants
    if 'confused_high.js' in file_path:
        return 'Enhanced - Confused High'
    if 'confused_medium.js' in file_path:
        return 'Enhanced - Confused Medium'
    if 'confused_low.js' in file_path:
        return 'Enhanced - Confused Low'
        
    # Enhanced Baseline Programs
    if 'enhanced_sketch_' in file_path:
        return 'Enhanced Program'
        
    # Original Filled Programs
    if re.search(r'sketch_\d+_program_\d+\.js', file_path):
        return 'Filled Program'
        
    # Original Sketch Files
    if file_path.endswith('sketch.js'):
        return 'Original Sketch'
        
    return None # Ignore files that don't match a category

def analyze_memory_usage():
    """
    Reads the performance.txt file and calculates the average memory usage for various
    categories of generated and obfuscated JavaScript files.
    """
    script_dir = os.path.dirname(os.path.abspath(__file__))
    project_root = os.path.dirname(script_dir)
    perf_txt_path = os.path.join(project_root, 'results', 'performance.txt')

    if not os.path.exists(perf_txt_path):
        print(f"Error: The file was not found at {perf_txt_path}")
        return

    memory_by_category = defaultdict(list)

    print(f"\nReading data from {perf_txt_path} for memory analysis...")

    with open(perf_txt_path, mode='r') as infile:
        reader = csv.reader(infile)
        next(reader)  # Skip header row
        for row in reader:
            if not row or len(row) < 4:
                continue

            file_path, _, _, memory_str = row[0], row[1], row[2], row[3]
            
            if not file_path or not memory_str:
                continue

            try:
                memory_kb = float(memory_str)
                category = get_file_category(file_path)
                if category:
                    memory_by_category[category].append(memory_kb)
            except (ValueError, TypeError):
                print(f"Warning: Could not parse memory for row: {row}")
                continue

    print("\n--- Average Memory Usage ---")
    if not memory_by_category:
        print("No data to analyze. The performance file might be empty or incorrectly formatted.")
        return

    avg_mems = {}
    for category, mems in memory_by_category.items():
        count = len(mems)
        avg_mem = sum(mems) / count if count > 0 else 0
        avg_mems[category] = {'avg': avg_mem, 'count': count}

    baseline_avg = avg_mems.get('Enhanced Program', {}).get('avg', 0)
    if baseline_avg == 0:
        print("Warning: Could not find 'Enhanced Program' baseline average to calculate deltas.")

    sort_order = [
        'Original Sketch', 'Filled Program', 'Enhanced Program',
        'Enhanced - Obfuscated Default', 'Enhanced - Obfuscated Low',
        'Enhanced - Obfuscated Medium', 'Enhanced - Obfuscated High',
        'Enhanced - Confused Low', 'Enhanced - Confused Medium',
        'Enhanced - Confused High'
    ]
    
    sorted_categories = sorted(avg_mems.keys(), key=lambda x: sort_order.index(x) if x in sort_order else len(sort_order))

    for category in sorted_categories:
        stats = avg_mems[category]
        avg_mem = stats['avg']
        count = stats['count']
        
        output = f"{category:<35} | Avg Memory: {avg_mem:,.2f} KB ({count} files)"

        if 'Enhanced -' in category and baseline_avg > 0:
            delta = ((avg_mem - baseline_avg) / baseline_avg) * 100
            delta_str = f"+{delta:,.2f}%" if delta > 0 else f"{delta:,.2f}%"
            output += f" | Delta: {delta_str}"
        
        print(output)

if __name__ == "__main__":
    analyze_performance()
    analyze_memory_usage()

