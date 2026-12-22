
import Users from "../models/users.model.js";

export const isAuthenticated = async (req, res, next) => {
    try {
       // res.locals.userInfo = null;
        if (!req.session.userId) {
     
            return res.redirect(
                "/auth/login?message=Please login first"
            );
        }
        console.log(req.session.userId)
        const user = await Users.findById(req.session.userId);

        if (!user) {
            
            req.session.destroy(() => {});
            return res.redirect("/auth/login");
        }
        req.user = user;
        res.locals.userInfo = user;
        
        next();

    } catch (error) {
        console.error(error);
        res.status(500).send("Authentication error");
    }
};
