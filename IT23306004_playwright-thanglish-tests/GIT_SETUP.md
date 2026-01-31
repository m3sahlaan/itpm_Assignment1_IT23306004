# Git Repository Setup Instructions

To make this project publicly available on GitHub:

1. **Create a new repository on GitHub**:
   - Go to https://github.com/new
   - Name: `playwright-thanglish-tests` (or your preferred name)
   - Description: "Automated functional testing suite for Changathi Tamil Converter using Playwright"
   - Select "Public" (required for marking)
   - Click "Create repository"

2. **Add remote and push from this local folder**:

   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/playwright-thanglish-tests.git
   git branch -M main
   git push -u origin main
   ```

3. **Verify public access**:
   - Visit your repo URL in a browser (should be publicly viewable without login)
   - Ensure all files including `README.md`, `package.json`, `run-tests.js`, and `test_cases_completed.csv` are visible

4. **Copy your repo link**:
   - Example: `https://github.com/YOUR_USERNAME/playwright-thanglish-tests`
   - Include this in your assignment submission

---

**Note**: Repositories that cannot be accessed during marking will not be evaluated. Keep your repo public!
