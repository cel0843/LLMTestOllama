$(document).ready(function () {
    const $chatLog = $('#chat-log');
    const $userInput = $('#user-input');
    const $sendBtn = $('#send-btn');

    function scrollToBottom() {
        $chatLog.scrollTop($chatLog[0].scrollHeight);
    }

    function appendMessage(role, text) {
        const msgClass = role === 'user' ? 'msg-user' : 'msg-assistant';
        const $msgDiv = $('<div>').addClass('msg').addClass(msgClass).text(text);
        $chatLog.append($msgDiv);
        scrollToBottom();
    }

    function sendMessage() {
        const message = $userInput.val().trim();
        if (!message) return;

        // Clear input
        $userInput.val('');

        // Append user message
        appendMessage('user', message);

        // Call API
        $.ajax({
            url: '/ai/chat',
            method: 'POST',
            contentType: 'application/json',
            data: JSON.stringify({ message: message }),
            success: function (response) {
                if (response.success) {
                    appendMessage('assistant', response.reply);
                } else {
                    appendMessage('assistant', 'Error: ' + (response.message || 'Unknown error'));
                }
            },
            error: function (xhr, status, error) {
                console.error('Error:', error);
                appendMessage('assistant', 'Error: Failed to communicate with server.');
            }
        });
    }

    // Event listeners
    $sendBtn.on('click', sendMessage);

    $userInput.on('keydown', function (e) {
        if (e.ctrlKey && e.key === 'Enter') {
            sendMessage();
        }
    });
});
