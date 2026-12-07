const buttons = document.querySelectorAll('.tab-btn');
const panels = document.querySelectorAll('.panel');

buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
        // 1. 모두 끈다
        buttons.forEach((b) => b.classList.remove('active'));
        panels.forEach((p) => p.classList.remove('active'));

        // 2. 누른 탭을 켠다
        btn.classList.add('active');

        // 3. 짝 패널을 켠다
        const target = document.querySelector('#' + btn.dataset.tab);
        target.classList.add('active');
    });
});

// 타이핑 효과 출처
var typed = new Typed("#typing", {
    strings: [
        "Hi, I'm a Designer, Dayeon Lee",
        "Welcom to my Website!"
    ],
    typeSpeed: 80,
    backSpeed: 80,
    backDelay: 1500,
    loop: true
});

