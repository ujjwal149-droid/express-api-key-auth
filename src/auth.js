// Fake Database
const API_KEYS = {
  'abc123': { name: 'Alice' },
  '12345': { name: 'Bob' }
};

function authMiddleware(req, res, next) {
    const apiKey = req.header("x-api-key");

    // checking if the api key is missing
    if(!apiKey) {
        return res.status(400).send("Api key is required!");
    }

    const user = API_KEYS[apiKey];

    // if invalid api key
    if(!user) {
        return res.status(401).send("Unauthorized.. Invalid API key");
    }

    // success
    req.user = user;
    next();
}

export default authMiddleware;