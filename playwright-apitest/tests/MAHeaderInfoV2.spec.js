const { test, expect } = require('@playwright/test');

test.describe('GET /api/MAHeaderInfoV2 — Browse Header Info for the Property', () => {

  test('returns 200 with valid ApplicationID, SessionID, and AssetName', async ({ request, baseURL }) => {
    const response = await request.get(`${baseURL}/api/MAHeaderInfoV2`, {
      params: {
        ApplicationID: process.env.APPLICATION_ID,
        AssetName:     '100011',
        SessionID:     process.env.SESSION_ID,
      },
    });

    expect(response.status()).toBe(200);
  });

});
