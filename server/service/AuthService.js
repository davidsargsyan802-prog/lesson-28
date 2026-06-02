const bcrypt = require('bcryptjs');

class AuthService {
    constructor(model) {
        this.model = model
    }

    async getUser() {
        const user = await this.model.users.findOne({ isActive : true });
        return user;
    }

    async PostRegInfo(body){
        
        const hashed = await bcrypt.hash(body.password, 10)

        const newUser = await this.model.users.create({
            ...body,
            password: hashed
        });
        return newUser;
    }

    async PostLoginInfo(body){
        const user = await this.model.users.findOne({ email : body.email });

        if (!user) {
            throw new Error('User not found');
        }
    
        const isMatch = await bcrypt.compare(body.password, user.password);
    
        if (!isMatch) {
            throw new Error('Wrong password');
        }
    
        await this.model.users.findByIdAndUpdate(user._id, {
            isActive: true
        }, { new: true });
    
        return user;
    }

    async PostLogoutInfo() {
        const user = await this.model.users.findOne({ isActive: true });

        if (!user) {
            throw new Error("No active user");
        }

        await this.model.users.findByIdAndUpdate(user._id, {
            isActive: false
        });

        return user;
    }
}

module.exports = AuthService;