const Contact = require("./contactSchema");

exports.createContact = async (req, res) => {
  try {
    const payload = await Contact.create({
      fname: req.body.fname,
      lname: req.body.lname,
      phone: req.body.phone,
      loc: req.body.loc
    });
    res.json({ success: true, message: "Contact saved successfully", payload });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to create contact" });
  }
};

exports.allContact = async (req, res) => {
  try {
    const payload = await Contact.find();
    res.json({ success: true, message: "Contacts fetched successfully", payload });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to fetch contacts" });
  }
};

exports.singleContact = async (req, res) => {
  try {
    const payload = await Contact.findById(req.params.id);
    res.json({ success: true, message: "Contact fetched successfully", payload });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to fetch contact" });
  }
};

exports.updateContact = async (req, res) => {
  try {
    const payload = await Contact.findByIdAndUpdate(
      req.params.id,
      {
        fname: req.body.fname,
        lname: req.body.lname,
        phone: req.body.phone,
        loc: req.body.loc
      },
      { new: true }
    );
    res.json({ success: true, message: "Contact updated successfully", payload });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to update contact" });
  }
};

exports.deleteContact = async (req, res) => {
  try {
    const payload = await Contact.deleteOne({ _id: req.params.id });
    res.json({ success: true, message: "Contact deleted successfully", payload });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to delete contact" });
  }
};
