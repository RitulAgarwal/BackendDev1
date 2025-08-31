const express = require('express');
const router = express.Router(); 

const person = require('../../node_tut3_MongoDB/models/person');
router.post('/', async(req,res)=>{
    try{
        const dataInput = req.body
        const newPerson = new person(dataInput);
        const response = await newPerson.save();
        console.log('data saved');
        res.status(200).json(response);
    }
    catch(error){
        console.log('error in saving person data', error);
        res.status(500).json({error: 'internal server error'});
    }
});
router.get('/',async(req,res)=>{
    try{
        const people = await person.find();
        res.status(200).json(people);
    }
    catch(error){
        console.log('error in fetching person data', error);
        res.status(500).json({error: 'internal server error'});
    }
});

router.get('/:workType', async(req, res)=>{
    try{
        const workType = req.params.workType; // // Extract the work type from the URL parameter
        if(workType =='chef' || workType =='waiter'||workType =='manager'){
            const response = await person.find({work: workType}) ;
            console. log ('response fetched'); 
            res. status(200).json (response) ;}
        else{
            res. status(404).json({error: 'Invalid work type'});
    }}
    catch (err){
        console.log(err);
        res. status (500).json({error: 'Internal Server Error'});
    }});
router.put('/:id', async (req, res) => {
    try {
        const personId = req.params.id; // Extract the person's ID from the URL parameter
        const updatedPersonData = req.body; // Updated data for theperson
        // Assuming you have a Person model
        console.log("i am here");
        const updatedPerson = await person.findByIdAndUpdate(personId, updatedPersonData, {
        new: true, // Return the updated document
        runValidators: true, // Run Mongoose validation
        });
        console.log("done")
        if (!updatedPerson) {
            return res.status(404).json({ error: 'Person not found'});}
    // Send the updated person data as a JSON response
        res.json(updatedPerson); } 
    catch (error) {
        console.error('Error updating person:', error);
        res.status(500).json({ error: 'Internal server error' });
    }});

router.delete('/:id', async (req, res) => {
    try{
        const personId = req.params.id;
        const deletedPerson = await person.findByIdAndDelete(personId);
        if (!deletedPerson) {
            return res.status(404).json({ error: 'Person not found' });
        }
        res.status(200).json({ message: 'Person deleted successfully' });
    }
    catch(err){
        console.error('Error deleting person:', err);
        res.status(500).json({ error: 'Internal server error' });
    }
});


module.exports = router;  
