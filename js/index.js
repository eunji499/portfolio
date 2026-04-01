document.addEventListener("DOMContentLoaded",()=>{
    const follower = document.getElementById('cursorFollower');
        const header = document.getElementById('main-header'); // 헤더 요소 가져오기

        // 멈추기 시작할 '거리' 설정 (픽셀 단위). 숫자를 키우면 더 멀리서부터 반응합니다.
        const safeDistance = 80; 

        document.addEventListener('mousemove', (e) => {
            const mouseX = e.clientX;
            const mouseY = e.clientY;

            // 1. 헤더의 현재 화면상 크기와 위치 정보(네모 상자 영역)를 가져옵니다.
            const headerRect = header.getBoundingClientRect();

            // 2. 헤더 네모 상자 안에서 마우스와 '가장 가까운 X, Y 좌표'를 찾습니다.
            const closestX = Math.max(headerRect.left, Math.min(mouseX, headerRect.right));
            const closestY = Math.max(headerRect.top, Math.min(mouseY, headerRect.bottom));

            // 3. 마우스 좌표와 헤더의 가장 가까운 좌표 사이의 거리를 계산합니다.
            const dx = mouseX - closestX;
            const dy = mouseY - closestY;
            const distance = Math.sqrt(dx * dx + dy * dy); // 수학의 피타고라스 정리 적용!

            // 4. 거리에 따라 다르게 동작하도록 지시합니다.
            if (distance > safeDistance) {
                // 거리가 80px 보다 멀 때: 평소처럼 마우스를 따라다님
                follower.style.left = mouseX + 'px';
                follower.style.top = mouseY + 'px';
                follower.style.opacity = '0.7'; // 다시 선명하게 보이도록 설정
            } else {
                // 거리가 80px 보다 가까울 때: 좌표 업데이트를 멈춤 (안 따라옴)
                follower.style.opacity = '0'; // 부드럽게 투명해지며 사라짐
            }
        });

})