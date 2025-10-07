const express = require(`express`);
const router = express.Router();
const { Passenger } = require ('../models/Passenger');


//Register new passenger
router.post('/passenger', (req, res) => {
  const { full_name, email, phone} = req.body;
  const newPassenger = {
    passenger_id: passenger.length + 1,
    full_name,
    email,
    phone,
    created_at: new Date()
  };
  passenger.push(newPassenger);
  res.status(201).json(newPassenger);
});

//Retrieve passenger profile
router.get('/passenger/:id', async (req, res) => {
  try {
    const passengerProf = await Passenger.findAll();
    res.json(passengerProf);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching sessions', error });
  }
});

module.exports = router;