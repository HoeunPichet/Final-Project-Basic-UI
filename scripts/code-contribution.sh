#!/bin/bash

echo "📊 Analyzing code contribution by lines..."

# Temporary output file
TMP_FILE=".author_line_counts"

# Use safe file handling
> "$TMP_FILE"

# Process each tracked file
git ls-files | \
  grep -Ev '\.(lock|json|yml|md|txt|csv|svg|ico|png|jpg|jpeg|webp)$' | \
  while IFS= read -r file; do
    git blame --line-porcelain "$file" | \
      grep "^author-mail " | \
      sed 's/^author-mail //' >> "$TMP_FILE"
  done

echo
echo "📦 Aggregating data..."

# Count lines per author email
sort "$TMP_FILE" | uniq -c | sort -nr > "$TMP_FILE.sorted"

TOTAL_LINES=$(awk '{s+=$1} END {print s}' "$TMP_FILE.sorted")

echo
echo "📈 Total lines of code: $TOTAL_LINES"
echo
echo "👥 Contribution by author email:"
echo "-------------------------------------"

awk -v total="$TOTAL_LINES" '{
  percent = ($1 / total) * 100
  printf "%-35s %10d lines (%.2f%%)\n", $2, $1, percent
}' "$TMP_FILE.sorted"

# Cleanup
rm "$TMP_FILE" "$TMP_FILE.sorted"
