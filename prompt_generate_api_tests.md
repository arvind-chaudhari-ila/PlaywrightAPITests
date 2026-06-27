### Generate and run API test cases found on @Bossier_Gvp_save.saz file
- use values from @Bossier_Gvp_save.saz 
- do NOT try to replace values in playwright.config.js instead use values found in @global-setup.js for the tests
- use ONLY urls prefixed with urls found in baseURL from playwright.config.js to generate test case
- if same url is used with differerent parameter values create separate test case for each url
- run tests after generate

# Test scenarios to cover for each endpoint:
- Valid path — valid request returns 200 success status passing all the valid required parameters which will produce only single test case

  - tests/
    - One spec file per endpoint
    - Use Playwright with JavaScript to generate test
   - playwright.config.js   - Base URL, timeouts, HTML reporter

# Rules:
- Use Playwright with JavaScript
- Keep code clean, modular, and maintainable
- Do NOT use plan mode
- Pass AXJDATA as string, Do NOT covert to base64
- if Content-Type: application/axj then parse as string, Do NOT convert to base64
- Do NOT ask for getting deleted tests from history or running history prompts.
