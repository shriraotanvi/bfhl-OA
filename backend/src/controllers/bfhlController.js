const graphService = require('../services/graphService');

const handleBfhlPost = (req, res) => {
    try {
        const { data } = req.body;

        if (!data || !Array.isArray(data)) {
            return res.status(400).json({
                is_success: false,
                message: "Invalid input. 'data' field must be an array of strings."
            });
        }

        const result = graphService.processData(data);

        // JSON names match screenshot exactly (using spaces in keys where shown)
        const response = {
            "user id": process.env.USER_ID || "Tanvi_Shrirao_24122004",
            "email_id": process.env.EMAIL_ID || "ts7647@srmist.edu.in",
            "college_roll_number": process.env.ROLL_NUMBER || "RA2311003011225",
            ...result
        };

        res.status(200).json(response);
    } catch (error) {
        console.error("Error in bfhl controller:", error);
        res.status(500).json({
            is_success: false,
            message: "Internal server error"
        });
    }
};

module.exports = {
    handleBfhlPost
};
