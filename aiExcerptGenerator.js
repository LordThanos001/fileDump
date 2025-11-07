document.addEventListener("DOMContentLoaded", function() {
    const starDiv = document.getElementById('star-div');
    const aiTextBox = document.getElementsByClassName('ai-text-box')[0];
    const typingElement = document.getElementById('typing-text');
    const createSummaryButtons = document.querySelectorAll('.create-summary');

    const text = "Chipotle, the globally recognized fast-casual brand, was expanding iChipotle, the globally recognized fast-casual brand, was expanding in France with new locations in Paris and Lyon. To make an impact in crowded urban neighborhoods, they needed a smarter way to stand out and drive in-store traffic beyond just running more digital ads.n France with new locations in Paris and Lyon...";

    createSummaryButtons.forEach(button => {
        button.addEventListener('click', function() {
            aiTextBox.style.display = 'block';
            setTimeout(() => aiTextBox.style.transform = 'scaleY(1)', 10);

            starDiv.classList.add('spinning');

            typingElement.textContent = '';
            let index = 0;
            const typingSpeed = 30;

            function type() {
                if (index < text.length) {
                    typingElement.textContent += text.charAt(index);
                    index++;
                    setTimeout(type, typingSpeed);
                } else {
                    starDiv.classList.remove('spinning');
                    starDiv.style.transform = 'rotate(0deg)';
                }
            }

            setTimeout(type, 2000);
        });
    });
});