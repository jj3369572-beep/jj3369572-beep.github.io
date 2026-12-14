document.getElementById('topBtn').addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 한국 표준시(KST)를 1초마다 갱신하는 실시간 시계
    const timeElement = document.getElementById('liveTime');
    const dateElement = document.getElementById('liveDate');
    const timeFormatter = new Intl.DateTimeFormat('ko-KR', {
      timeZone: 'Asia/Seoul', hour: '2-digit', minute: '2-digit', second: '2-digit',
      hourCycle: 'h23'
    });
    const dateFormatter = new Intl.DateTimeFormat('ko-KR', {
      timeZone: 'Asia/Seoul', year: 'numeric', month: 'long', day: 'numeric', weekday: 'long'
    });
    function updateClock() {
      const now = new Date();
      timeElement.textContent = timeFormatter.format(now);
      dateElement.textContent = dateFormatter.format(now);
      timeElement.dateTime = now.toISOString();
      dateElement.dateTime = now.toISOString();
    }
    updateClock();
    setInterval(updateClock, 1000);
