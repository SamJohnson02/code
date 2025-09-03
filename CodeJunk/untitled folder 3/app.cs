/* Style the dropdown button */
.dropbtn {
  background-color: #4CAF50;
  color: white;
  padding: 16px;
  font-size: 16px;
  border: none;
}

/* Style the dropdown content (hidden by default) */
.dropdown-content {
  display: none;
  position: absolute;
  z-index: 1;
}

/* Style the buttons inside the dropdown */
.btn {
  background-color: #f1f1f1;
  color: black;
  padding: 12px 16px;
  border: none;
  cursor: pointer;
  width: 100%;
  text-align: left;
}

/* Add a hover effect for buttons inside the dropdown */
.btn:hover {
  background-color: #ddd;
}

/* Show the dropdown menu on hover */
.dropdown:hover .dropdown-content {
  display: block;
}

/* Change the background color of the dropdown button when the dropdown content is shown */
.dropdown:hover .dropbtn {
  background-color: #3e8e41;
}
