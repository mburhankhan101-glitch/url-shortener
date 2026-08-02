const { nanoid } = require('nanoid');
const URL = require('../models/url');

async function handleGenerateNewShortURL(req, res) {
    const body = req.body;
    if(!body.URL) return res.status(400).json({error: 'url is required'})
    const shortId = nanoid(8);
    await URL.create({
        shortId: shortId,
        redirectUrl: body.URL,
        visitHistory: [],
    });

    return res.json({ id: shortId});
}

async function handleRedirect(req, res) {
    const { shortId } = req.params;
    const entry = await URL.findOneAndUpdate(
        { shortId },
        { $push: { visitHistory: { timestamp: Date.now() } } },
        { new: true }
    );
    if (!entry) return res.status(404).json({ error: 'short URL not found' });
    return res.redirect(entry.redirectUrl);
}

module.exports = {
    handleGenerateNewShortURL,
    handleRedirect,
}