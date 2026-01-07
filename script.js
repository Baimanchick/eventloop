// function log(value){
//     console.log(value)
// }
// log('1')

// setTimeout(() => {
//     log('setTimeout 1')
//     Promise.resolve().then(() => {
//         log('Promise setTimeout')
//     })
//     queueMicrotask(() => {
//         log('QueueMicrotask 1 setTimeout')
//     })
//     queueMicrotask(() => {
//         log('QueueMicrotask 2 setTimeout')
//     })
// }, 0)

// setTimeout(() => {
//     log('setTimeout 2')
// }, 0)

// queueMicrotask(() => {
//     log('QueueMicrotask 1')
// })

// Promise.resolve().then(() => {
//     log('promise 1')
// })


// queueMicrotask(() => {
//     log('QueueMicrotask 2')
// })


// Promise.resolve().then(() => {
//     log('promise 2')
// })

// log('4')

//!

// const button = document.getElementById('button')
// const header = document.getElementById('header')

// let counter = 0

// button.addEventListener('click', () => {
//     counter += 1
//     header.innerText = counter.toString()
//     header.appendChild(document.createElement('div'))
//     console.log('change')

//     Promise.resolve().then(() => console.log('promise'))
//     queueMicrotask(() => console.log('queue call'))

//     setTimeout(() => console.log('setTimeout'), 0)
// })
// const mutationObserver = new MutationObserver((mutations) => {
//     console.log(mutations)
// })

// mutationObserver.observe(header, {
//     subtree: true,
//     attributeOldValue: true,
//     childList: true
// })

