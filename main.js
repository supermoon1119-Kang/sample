
class FortuneCard extends HTMLElement {
    constructor() {
        super();
        const shadow = this.attachShadow({ mode: 'open' });

        const wrapper = document.createElement('div');
        wrapper.setAttribute('class', 'fortune-card');

        const style = document.createElement('style');
        style.textContent = `
            .fortune-card {
                background: var(--card-background, #34495e);
                border-radius: 15px;
                padding: 2rem;
                box-shadow: 0 10px 20px rgba(0,0,0,0.19), 0 6px 6px rgba(0,0,0,0.23), inset 0 0 1px rgba(255,255,255,0.3);
                max-width: 400px;
                text-align: center;
                animation: fadeIn 0.5s ease-in-out;
            }

            p {
                font-size: 1.2rem;
                line-height: 1.6;
                color: var(--text-color, #ecf0f1);
            }

            @keyframes fadeIn {
                from { opacity: 0; transform: translateY(20px); }
                to { opacity: 1; transform: translateY(0); }
            }
        `;

        const fortuneText = document.createElement('p');
        fortuneText.textContent = this.getAttribute('fortune') || '운세를 기다리고 있습니다...';

        shadow.appendChild(style);
        shadow.appendChild(wrapper);
        wrapper.appendChild(fortuneText);
    }
}

customElements.define('fortune-card', FortuneCard);

const fortunes = [
    "오늘은 새로운 시작을 하기에 좋은 날입니다.",
    "생각지 못한 행운이 찾아올 것입니다.",
    "주변 사람들에게 친절을 베풀면 좋은 일이 생길 것입니다.",
    "어려움이 있더라도 끈기있게 나아가면 해결될 것입니다.",
    "새로운 인연을 만날 수 있는 하루입니다.",
    "휴식이 필요한 시점입니다. 잠시 쉬어가세요.",
    "당신의 노력이 곧 결실을 맺을 것입니다.",
    "긍정적인 마음을 유지하면 모든 일이 잘 풀릴 것입니다.",
    "오랫동안 고민했던 문제가 해결의 실마리를 찾을 것입니다.",
    "작은 변화가 큰 행운을 가져다 줄 것입니다."
];

document.getElementById('get-fortune').addEventListener('click', () => {
    const fortuneContainer = document.getElementById('fortune-container');
    const randomFortune = fortunes[Math.floor(Math.random() * fortunes.length)];

    fortuneContainer.innerHTML = ''; // Clear previous fortune

    const fortuneCard = document.createElement('fortune-card');
    fortuneCard.setAttribute('fortune', randomFortune);

    fortuneContainer.appendChild(fortuneCard);
});
