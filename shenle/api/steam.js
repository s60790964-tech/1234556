// api/steam.js
const fetch = require('node-fetch');

module.exports = async (req, res) => {
  const { key, steamid } = req.query;
  if (!key || !steamid) {
    return res.status(400).json({ error: '缺少 key 或 steamid' });
  }
  const url = `https://api.steampowered.com/IPlayerService/GetOwnedGames/v1/?key=${key}&steamid=${steamid}&include_appinfo=true&include_played_free_games=true&format=json`;
  try {
    const response = await fetch(url);
    const data = await response.json();
    res.status(200).json(data);
  } catch (err) {
    res.status(502).json({ error: 'Steam API 请求失败' });
  }
};