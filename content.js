const style = document.createElement('style');
//._ak8n, ._ak8q, ._ak8j, 
style.textContent = `
  ._ak72, .message-out ._amk4, .message-in ._amk4, #main header { 
    filter: blur(20px) !important;
    transition: filter 0.3s ease;
  }
  ._ak72:hover, .message-out ._amk4:hover, .message-in ._amk4:hover, #main header:hover {
    filter: blur(0px) !important;
  }
`;
document.head.appendChild(style);