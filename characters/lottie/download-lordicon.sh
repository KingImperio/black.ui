#!/bin/bash

# Lordicon Download Script
# Requires: LORDICON_API_KEY environment variable
# Usage: ./download-lordicon.sh [search_term] [output_filename]

set -e

# Check for API key
if [ -z "$LORDICON_API_KEY" ]; then
    echo "Error: LORDICON_API_KEY environment variable not set"
    echo "Please set it with: export LORDICON_API_KEY=your-api-key"
    echo "Get your API key at: https://lordicon.com"
    exit 1
fi

# Configuration
API_BASE="https://api.lordicon.com/v1"
OUTPUT_DIR="/root/black.ui/characters/lottie"
SEARCH_TERMS=("robot" "ai" "assistant" "thinking" "check" "success" "error" "warning" "loading" "wave" "alert" "brain")

# Function to search icons
search_icons() {
    local query=$1
    local page=${2:-1}
    local per_page=${3:-20}
    
    curl -s -H "Authorization: Bearer $LORDICON_API_KEY" \
         "$API_BASE/icons?query=$query&page=$page&per_page=$per_page"
}

# Function to download icon
download_icon() {
    local json_url=$1
    local output_file=$2
    
    curl -s -o "$output_file" "$json_url"
    echo "Downloaded: $output_file"
}

# Main execution
if [ "$1" == "--search" ]; then
    # Search mode
    query=$2
    if [ -z "$query" ]; then
        echo "Usage: $0 --search <query>"
        exit 1
    fi
    
    echo "Searching for: $query"
    search_icons "$query" | jq .
    
elif [ "$1" == "--download-all" ]; then
    # Download all search terms
    echo "Downloading icons for all search terms..."
    
    for term in "${SEARCH_TERMS[@]}"; do
        echo ""
        echo "=== Searching: $term ==="
        
        # Search for icons
        results=$(search_icons "$term")
        
        # Extract first free icon URL (this is a simplified example)
        # In reality, you'd need to parse the JSON and find free icons
        echo "Search results (first page):"
        echo "$results" | jq -r '.data[] | select(.free == true) | .lottie.json // empty' 2>/dev/null || true
        
        sleep 1  # Rate limiting
    done
    
elif [ "$1" == "--direct" ]; then
    # Direct CDN download (if you know the hash)
    hash=$2
    output=$3
    
    if [ -z "$hash" ] || [ -z "$output" ]; then
        echo "Usage: $0 --direct <hash> <output_file>"
        echo "Example: $0 --direct abc123 lordicon-robot.json"
        exit 1
    fi
    
    url="https://cdn.lordicon.com/$hash.json"
    download_icon "$url" "$OUTPUT_DIR/$output"
    
else
    echo "Lordicon Download Script"
    echo ""
    echo "Usage:"
    echo "  $0 --search <query>           Search for icons"
    echo "  $0 --download-all             Download all search terms"
    echo "  $0 --direct <hash> <file>     Download by hash directly"
    echo ""
    echo "Examples:"
    echo "  $0 --search robot"
    echo "  $0 --direct abc123def lordicon-robot.json"
    echo ""
    echo "Environment Variables:"
    echo "  LORDICON_API_KEY    Your Lordicon API key (required)"
    echo ""
    echo "Get your API key at: https://lordicon.com"
fi