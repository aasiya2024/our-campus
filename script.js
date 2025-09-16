function toggleMembers(houseId) {
  const membersDiv = document.getElementById(`${houseId}-members`);
  const button = document.querySelector(`button[onclick="toggleMembers('${houseId}')"]`);

  // Toggle the 'show' class to trigger the CSS animation
  membersDiv.classList.toggle('show');

  // Check if the content is now shown and update the button text
  if (membersDiv.classList.contains('show')) {
      button.textContent = "Show Less";
  } else {
      button.textContent = "Know More";
  }
}