import mongoose from "mongoose"
import contact from "../models/contact.models.js"
import Users from "../models/users.model.js"
import { validationResult } from 'express-validator'


export const home = async (req, res) => {
   
    try {
        const { page = 1, limit = 5 } = req.query
        const options = {
            page: parseInt(page),
            limit: parseInt(limit)
        }
        // get authenticate user from the middleware
            console.log(req.user)
     
        const getData = await contact.paginate({}, options)
    //  res.send(getData)
        res.render('home', {
            userInfo: req.user,
            getData: getData.docs,
            totalDocs:	getData.totalDocs,
            limit:	getData.limit,
            totalPages:	getData.totalPages,
            currentPage:	getData.page,
            pagingCounter:	getData.pagingCounter,
            hasPrevPage:	getData.hasPrevPage,
            hasNextPage:	getData.hasNextPage,
            prevPage:	getData.prevPage,
            nextPage:	getData.nextPage
        })

    } catch (error) {
          res.render('500', { message: "jk" + error })
    }

}

export const showContact =async (req, res) =>{
      // console.log("we are in show contact function.")

      var paramsId = mongoose.Types.ObjectId.isValid(req.params.id)
      if(!paramsId){
        return res.render('404', { message: "Invalid Id" })
        res.end()
      }
   
    try {
         const getVal = await contact.findOne({ _id:req.params.id })
        if(!getVal) return res.render('404', { message: "contact not found" })
        res.render('show-contact', {getVal})
    } catch (error) {
        res.render('500', { message: error })
    }
 
    //res.send(getVal)
   
}

export const editContact = async (req, res) =>{
       var paramsId = mongoose.Types.ObjectId.isValid(req.params.id)
      if(!paramsId){
        return res.render('404', { message: "Invalid Id" })
        res.end()
      }
    const getVal = await contact.findOne({ _id: req.params.id })
    res.render('edit-contact', {getVal})
}

export const updateContact =async (req, res) =>{
       var paramsId = mongoose.Types.ObjectId.isValid(req.params.id)
      if(!paramsId){
        return res.render('404', { message: "Invalid Id" })
        res.end()
      }
    const userId = req.params.id
        // await contact.updateOne(
        //     {
        //         _id: userId
        //     },
        // {
        //     first_name: req.body.first_name,
        //     last_name: req.body.last_name,
        //     email: req.body.email,
        //     mobile_no: req.body.mobile_no,
        //     address: req.body.address
        // })
        const {first_name, last_name, email, mobile_no, address} = req.body
       await contact.findByIdAndUpdate(userId, {first_name, last_name, email, mobile_no, address})
    res.redirect('/dashboard')

}
export const addContact = (req, res) =>{
    res.render('add-contact', { errors: 0, oldData: ''})
}

export const storeContact = async (req, res) => {

    const errors = validationResult(req);

    // If validation fails
    if (!errors.isEmpty()) {
        return res.render('add-contact', {
            errors: errors.array(),
            oldData: req.body
        });
    }

    // If validation passes
    try {
        await contact.create({
            ...req.body,
            profile_image: req.file ? req.file.filename : null
        });
     //   req.session.developerName = "Code with Junaid"
        return res.redirect('/dashboard');
    } catch (error) {
        console.log(error);
        return res.status(500).send('Something went wrong');

    }

};


// export const storeContact = (req, res) =>{

//     const errors = validationResult(req);

//     res.render('add-contact', { errors: errors.array() })

//     if(errors.isEmpty()){
//          contact.create({
//             ...req.body,
//             profile_image: req.file ? req.file.filename : null
//         })
//        res.redirect('/')
//     }
  
//     // const data = {
//     //     "first_name": req.body.first_name,
//     //     "last_name": req.body.last_name,
//     //     "email": req.body.email,
//     //     "mobile_no": req.body.mobile_no,
//     //     "address": req.body.address
//     // }
//    // contact.insertOne(data)
  
// }

export const deleteContact =async (req, res) =>{
       var paramsId = mongoose.Types.ObjectId.isValid(req.params.id)
      if(!paramsId){
        return res.render('404', { message: "Invalid Id" })
        res.end()
      }
    const delId = req.params.id

    await contact.findByIdAndDelete(delId)

    res.redirect("/dashboard")
}