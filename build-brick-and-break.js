export function build(brickCount) {
    let i = 0;
    const interval = setInterval(() => {
        if (i >= brickCount) {
            clearInterval(interval);
            return;
        }
        i++;
        const brick = document.createElement('div');
        brick.id = `brick-${i}`;

        if (i % 3 === 2) {
            brick.dataset.foundation = 'true';
        }

        document.body.appendChild(brick);
    }, 100);
}

export function repair(...ids) {
    ids.forEach(id => {
        const brick = document.getElementById(id);
        if (brick) {
            if (brick.dataset.foundation === 'true') {
                brick.dataset.repaired = 'in progress';
            } else {
                brick.dataset.repaired = 'true';
            }
        }
    });
}

export function destroy() {
    const bricks = document.querySelectorAll('div[id^="brick-"]');
    if (bricks.length > 0) {
        const lastBrick = bricks[bricks.length - 1];
        lastBrick.remove();
    }
}
