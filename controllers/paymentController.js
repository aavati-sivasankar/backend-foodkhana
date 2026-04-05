const Stripe = require('stripe');
const stripe = Stripe(process.env.STRIPE_KEY); // 🔥 from Stripe dashboard

exports.createPaymentIntent = async (req, res) => {
    try {
        const { amount } = req.body; // amount in paise

        const paymentIntent = await stripe.paymentIntents.create({
            amount: amount,
            currency: "inr",
            automatic_payment_methods: {
                enabled: true,
            },
        });

        res.json({
            clientSecret: paymentIntent.client_secret
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};