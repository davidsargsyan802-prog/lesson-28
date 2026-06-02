class AuthController {
    async getUser(req, res) {
      try {
        const user = await req.app.locals.services.auth.getUser();

        if (!user || user.length === 0 || user.isActive === false) {
            return res.json({ error : "user is not found." });
        }
        res.status(200).set({
            'content-type': 'application/json',
        }).json({ user })
      } catch (error) {
        res.status(400).json({ message : error.message })
      }
    }

    async PostRegInfo(req, res){
        console.log(req.body);
      try {
        const newUser = await req.app.locals.services.auth.PostRegInfo(req.body);
        res.status(200).set({
          'content-type': 'application/json',
        }).json({ newUser })
      } catch (error) {
        res.status(200).json({ error : error.message })
      }
    }

    async PostLoginInfo(req, res){
      try {
        const user = await req.app.locals.services.auth.PostLoginInfo(req.body);
        res.status(200).set({
          'content-type' : 'application/json',
        }).json({ user });
      } catch (error) {
        res.status(400).json({ error : error.message })
      }
    }

    async PostLogoutInfo(req, res){
      try {
        const user = await req.app.locals.services.auth.PostLogoutInfo();
        res.status(200).set({
          'content-type' : 'application/json',
        }).json({ user });
      } catch (error) {
        res.status(400).json({ error : error.message })
      }
    }
}

module.exports.authcontroller = new AuthController();