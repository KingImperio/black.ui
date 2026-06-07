# Lordicon Lottie Animation Download Report

## Summary
- **Total Downloaded**: 0 (requires API authentication)
- **Total Blocked**: 0 (blocked by authentication requirement)
- **Manual Downloads Needed**: All icons require manual download or API setup

## Findings

### Lordicon Service Overview
- **Website**: https://lordicon.com
- **Library Size**: 43,900+ animated icons
- **Free Tier**: 9,000+ free icons (attribution required)
- **PRO Tier**: 34,800+ premium icons ($8/month annually)
- **License**: Free tier requires attribution; PRO removes requirement

### Technical Constraints
1. **API Authentication Required**: Lordicon API requires a token obtained after account creation
2. **JavaScript-Dependent Browsing**: The icon library is a Single Page Application (SPA)
3. **CDN URL Pattern**: `https://cdn.lordicon.com/[hash].json` (hash is icon-specific)
4. **Rate Limiting**: API has request limits with rate headers

### Icon Categories Available
Based on search, Lordicon offers icons in these relevant categories:
- **AI/Robot/Assistant**: Robot icons, AI-related animations
- **Status Icons**: Checkmarks, alerts, loading states
- **Character Animations**: Waves, gestures, interactive states

## How to Download from Lordicon

### Method 1: Manual Download via Website (Recommended)
1. Visit https://lordicon.com/icons
2. Create a free account (email or Google)
3. Search for icons using these terms:
   - `robot`
   - `ai`
   - `assistant`
   - `thinking`
   - `check` / `success`
   - `error` / `warning`
   - `loading`
   - `wave`
   - `alert`
   - `brain`
4. Filter by "Free" tier
5. Click on an icon to open the editor
6. Click "Export" → "Lottie JSON" → "Raw" or "Default"
7. Save the JSON file

### Method 2: API Integration (For Developers)
1. Sign up at https://lordicon.com
2. Navigate to API section and create a project
3. Obtain authentication token
4. Use API endpoint: `GET /v1/icons` with Authorization header
5. Example API call:
   ```bash
   curl -H "Authorization: Bearer YOUR_TOKEN" "https://api.lordicon.com/v1/icons?query=robot"
   ```

### Method 3: CDN Direct Access (If You Know Icon Hash)
If you find icon hashes in documentation or examples:
```bash
curl -O https://cdn.lordicon.com/[HASH].json
```

## Specific Icons to Look For

### AI/Robot Icons
- Search: `robot`, `ai`, `assistant`, `chatbot`
- Example found: `461-robot` (outline, wired style)

### Status Icons
- Search: `check`, `success`, `error`, `warning`, `alert`
- Search: `loading`, `spinner`, `progress`

### Character Animations
- Search: `wave`, `gesture`, `hand`

### Brain/Thinking
- Search: `brain`, `thinking`, `idea`, `lightbulb`

## Alternative Free Sources Already in Use

### 1. useAnimations (MIT License)
- Already downloaded: `useanim-*.json` files
- License: MIT (no attribution required)
- Best for: UI primitives (checkmarks, loaders, menus)

### 2. LottieFiles
- Some files downloaded: `github-*.json`
- License: Lottie Simple License (commercial use allowed)
- Note: Automated downloads often blocked (403 errors)

### 3. IconKing
- URL: https://www.iconking.net/all-assets?type=lottie&price=free
- 500+ free animations
- No account required

## License Information

### Lordicon Free Tier
- **License**: Personal use with attribution
- **Attribution Required**: Yes, must link back to Lordicon
- **Commercial Use**: Not allowed (requires PRO)
- **Attribution Format**: 
  ```html
  Icons by Lordicon (https://lordicon.com)
  ```

### Lordicon PRO Tier
- **License**: Personal & Commercial use
- **Attribution**: Not required
- **Cost**: $8/month (billed annually)

## Next Steps

### Immediate Actions
1. **Manual Download**: Visit Lordicon website and download specific icons
2. **API Setup**: If automating, create account and obtain API key
3. **Alternative Sources**: Continue using useAnimations (already MIT licensed)

### Recommended Icons to Download
Based on black.ui character needs:
1. `robot` - For AI assistant character
2. `thinking` - For processing/thinking state
3. `check` / `success` - For completed actions
4. `error` / `alert` - For error states
5. `loading` - For loading/processing states
6. `wave` - For greeting animations
7. `brain` - For AI/intelligence concept

## File Naming Convention (for consistency)
If downloading from Lordicon, use:
```
lordicon-[name].json
```
Examples:
- `lordicon-robot.json`
- `lordicon-thinking.json`
- `lordicon-check.json`
- `lordicon-error.json`
- `lordicon-loading.json`
- `lordicon-wave.json`
- `lordicon-brain.json`

## Status Summary
| Category | Search Terms | Free Count | Downloaded | Manual Required |
|----------|--------------|------------|------------|-----------------|
| AI/Robot | robot, ai, assistant | Unknown | 0 | Yes |
| Status | check, error, loading | Unknown | 0 | Yes |
| Character | wave, gesture | Unknown | 0 | Yes |
| Brain | brain, thinking | Unknown | 0 | Yes |
| **Total** | - | **9,000+** | **0** | **Yes** |

---
*Report generated: 2026-06-07*
*Note: Lordicon requires authentication for API access and automated downloads.*