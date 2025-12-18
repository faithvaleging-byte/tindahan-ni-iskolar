const Item = require("../models/Item");

exports.searchItems = async (req, res) => {
    try {
        const { q } = req.query;

        const items = await Item.find({
            title: { $regex: q || "", $options: "i" }
        });

        res.json(items);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
