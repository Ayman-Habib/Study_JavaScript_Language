function _floorPos(n) {
    let res = 0
    let step = 1

    if (n >= 1) {
        let x = n
        let k = 0
        while (x >= 2) {
            x = x / 2
            k = k + 1
        }
        step = 1
        while (k > 0) {
            step = step * 2
            k = k - 1
        }
    }

    while (step >= 1) {
        if (res + step <= n) {
            res = res + step
        }
        step = step / 2
    }
    return res
}

function floor(n) {
    if (n !== n) return NaN
    if (n === Infinity || n === -Infinity) return n

    if (n >= 0) {
        return _floorPos(n)
    } else {
        let m = -n
        let f = _floorPos(m)
        if (m === f) {
            let r = -f
            if (r === 0) return 0
            return r
        } else {
            let r = -(f + 1)
            if (r === 0) return 0
            return r
        }
    }
}

function ceil(n) {
    if (n !== n) return NaN
    if (n === Infinity || n === -Infinity) return n

    let r = -floor(-n)
    if (r === 0) return 0
    return r
}

function trunc(n) {
    if (n !== n) return NaN
    if (n === Infinity || n === -Infinity) return n

    if (n >= 0) {
        return floor(n)
    } else {
        let r = -floor(-n)
        if (r === 0) return 0
        return r
    }
}

function round(n) {
    if (n !== n) return NaN
    if (n === Infinity || n === -Infinity) return n

    let t = trunc(n)
    let f = n - t

    if (n >= 0) {
        if (f >= 0.5) {
            return t + 1
        } else {
            return t
        }
    } else {
        if ((t - n) > 0.5) {
            return t - 1
        } else {
            return t
        }
    }
}
